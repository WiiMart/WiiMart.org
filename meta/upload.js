(() => {
    const API = "https://uploads.wiimart.org";
    const FALLBACK = "Something went wrong. Try again later.";
    const STATUS = {
        refused: "Refused",
        waiting: "Waiting",
        approved: "Approved",
        rejected: "Rejected",
        live: "On the Wii Shop"
    };
    const byId = id => document.getElementById(id);
    const views = document.querySelectorAll("[data-view]");
    let upload = null;
    let transfer = null;
    let maxBytes = Infinity;

    function show(name) {
        views.forEach(view => {
            view.hidden = !view.dataset.view.split(" ").includes(name);
        });
    }

    function setText(name, value) {
        document.querySelectorAll(`[data-text="${name}"]`).forEach(element => {
            element.textContent = value;
        });
    }

    function setError(id, message) {
        const element = byId(id);
        element.textContent = message || "";
        element.hidden = !message;
    }

    function readable(bytes) {
        return bytes >= 1048576 ? `${(bytes / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1024))} KB`;
    }

    async function call(path, method = "GET", body = null) {
        const options = { method, credentials: "include" };
        if (body) {
            options.headers = { "Content-Type": "application/json" };
            options.body = JSON.stringify(body);
        }
        let response;
        let data;
        try {
            response = await fetch(API + path, options);
            data = await response.json();
        } catch {
            throw new Error(FALLBACK);
        }
        if (!response.ok) {
            leave(response.status, data);
            throw new Error(data.error || FALLBACK);
        }
        return data;
    }

    function leave(status, data) {
        if (status === 401) {
            show("login");
        } else if (data.access) {
            show(data.access);
        }
    }

    function showPicked(data) {
        upload = data;
        byId("pickEmpty").hidden = true;
        byId("pickBusy").hidden = true;
        byId("pickDone").hidden = false;
        byId("pickIcon").src = `${API}/uploads/${data.id}/icon.png`;
        setText("file", data.file_name);
        setText("size", readable(data.size));
    }

    function clearPicked() {
        upload = null;
        byId("rom").value = "";
        byId("pickEmpty").hidden = false;
        byId("pickBusy").hidden = true;
        byId("pickDone").hidden = true;
    }

    function pick(file) {
        if (transfer) {
            transfer.abort();
            transfer = null;
        }
        clearPicked();
        if (!/\.wad$/i.test(file.name)) {
            setError("errFile", "That file is not a WAD.");
            return;
        }
        if (file.size > maxBytes) {
            setError("errFile", `The WAD can be ${readable(maxBytes)} at most.`);
            return;
        }
        setError("errFile");
        byId("pickEmpty").hidden = true;
        byId("pickBusy").hidden = false;
        byId("pickBar").value = 0;
        setText("file", file.name);

        const request = new XMLHttpRequest();
        transfer = request;
        request.open("POST", `${API}/uploads`);
        request.withCredentials = true;
        request.setRequestHeader("X-File-Name", encodeURIComponent(file.name));
        request.upload.addEventListener("progress", event => {
            if (event.lengthComputable) {
                byId("pickBar").value = event.loaded / event.total * 100;
            }
        });
        request.addEventListener("loadend", () => {
            if (transfer !== request) {
                return;
            }
            transfer = null;
            let data = {};
            try {
                data = JSON.parse(request.responseText);
            } catch {
                data = {};
            }
            if (request.status === 200) {
                showPicked(data);
                return;
            }
            clearPicked();
            setError("errFile", data.error || FALLBACK);
            leave(request.status, data);
        });
        request.send(file);
    }

    async function submit(event) {
        event.preventDefault();
        const title = byId("romTitle").value.trim();
        const description = byId("romText").value.trim();
        setError("errSend");
        setError("errTitle", title ? "" : "Add a title.");
        setError("errText", description ? "" : "Add a description.");
        if (!upload) {
            setError("errFile", transfer ? "Wait until the WAD is uploaded." : byId("errFile").textContent || "Pick a WAD first.");
        }
        if (!upload || !title || !description) {
            return;
        }
        setText("title", title);
        show("checking");
        try {
            const result = await call(`/uploads/${upload.id}`, "POST", { title, description });
            setText("reason", result.reason);
            show(result.status === "waiting" ? "sent" : "refused");
        } catch (error) {
            if (!document.querySelector('[data-view="checking"]').hidden) {
                show("form");
            }
            setError("errSend", error.message);
        }
    }

    function another() {
        byId("rom").disabled = false;
        clearPicked();
        byId("uploadForm").reset();
        show("form");
    }

    async function startUpload() {
        byId("rom").addEventListener("change", event => {
            if (event.target.files[0]) {
                pick(event.target.files[0]);
            }
        });
        byId("uploadForm").addEventListener("submit", submit);
        byId("romTitle").addEventListener("input", () => setError("errTitle"));
        byId("romText").addEventListener("input", () => setError("errText"));
        byId("change").addEventListener("click", () => show("form"));
        byId("another").addEventListener("click", another);

        const wanted = new URLSearchParams(window.location.search).get("edit");
        if (wanted) {
            const found = (await call("/uploads")).uploads.find(one => one.id === wanted);
            if (found) {
                byId("rom").disabled = true;
                byId("romTitle").value = found.title;
                byId("romText").value = found.description;
                showPicked(found);
            }
        }
        show("form");
    }

    function button(label, action) {
        const element = document.createElement("button");
        element.type = "button";
        element.textContent = label;
        element.addEventListener("click", () => action(element));
        return element;
    }

    function cell(row, content, tag = "td") {
        const element = document.createElement(tag);
        element.append(content);
        row.append(element);
        return element;
    }

    function addRow(one) {
        const row = document.createElement("tr");
        const name = cell(row, "", "th");
        name.scope = "row";
        if (one.status !== "rejected") {
            const icon = document.createElement("img");
            icon.alt = "";
            icon.src = `${API}/uploads/${one.id}/icon.png`;
            name.append(icon);
        }
        name.append(one.title);
        cell(row, readable(one.size));
        cell(row, one.date);
        const status = document.createElement("span");
        status.className = one.status;
        status.textContent = STATUS[one.status];
        const state = cell(row, status);
        if (one.status === "approved") {
            state.append(document.createElement("br"), one.release_day);
        }
        const options = cell(row, "");
        if (["refused", "waiting", "approved"].includes(one.status)) {
            options.append(button("Edit", () => {
                window.location.href = `upload?edit=${one.id}`;
            }));
        }
        if (one.status !== "live") {
            options.append(button("Delete", async element => {
                if (element.textContent === "Delete") {
                    element.textContent = "Sure?";
                    return;
                }
                element.disabled = true;
                try {
                    await call(`/uploads/${one.id}`, "DELETE");
                    row.remove();
                    if (!byId("rows").children.length) {
                        show("empty");
                    }
                } catch (error) {
                    element.disabled = false;
                    setError("errList", error.message);
                }
            }));
        }
        byId("rows").append(row);
    }

    async function startList() {
        const { uploads } = await call("/uploads");
        uploads.forEach(addRow);
        show(uploads.length ? "list" : "empty");
    }

    async function start() {
        document.querySelectorAll("[data-login]").forEach(link => {
            link.href = `${API}/login`;
        });
        byId("logout").addEventListener("click", async event => {
            event.preventDefault();
            await call("/logout", "POST").catch(() => {});
            window.location.href = "upload";
        });
        try {
            const me = await call("/me");
            if (me.access !== "ok") {
                show(me.access);
                return;
            }
            maxBytes = me.max_bytes;
            setText("user", me.name);
            byId("avatar").src = me.avatar;
            await (byId("uploadForm") ? startUpload() : startList());
        } catch {
            show("offline");
        }
    }

    document.addEventListener("DOMContentLoaded", start);
})();
