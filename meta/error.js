const apiHeaders = {
    "User-Agent": "-",
    "Save-Data": "on",
    "Accept": "application/json;charset=utf-8,*/*;q=0.0",
    "Accept-Language": "en-US;q=1.0,en;q=0.9,*;q=0.5"
}

async function checkAPIIsUp() {
    const abort = new AbortController();
    const timeout = setTimeout(() => {
        return false;
    }, 5000);
    try {
        const resp = await fetch("https://api.idkwhereisthis.name/api/wmerrorcheck/error_list.json?healthcheck",{signal:abort.signal,headers:apiHeaders});
        clearTimeout(timeout);
        if (resp.ok) {
            return true;
        }
        return false;
    } catch (e) {
        return false;
    }
}

async function getErrorWithAPI(errCode) {
    if (!errCode) {
        return [null,null];
    }
    const abort = new AbortController();
    const timeout = setTimeout(() => {
        return [null,null];
    }, 20000);
    try {
        const resp = await fetch("https://api.idkwhereisthis.name/api/wmerrorcheck/error_list.json",{signal:abort.signal,headers:apiHeaders});
        clearTimeout(timeout);
        if (!resp.ok) {
            return [null,null];
        }
        const raw = await resp.text();
        const json = JSON.parse(raw);
        checkErr = json[errCode];
        if (!checkErr) {
            return [null,null];
        }
        return [checkErr.description,checkErr.fix];
    } catch (e) {
        return [null,null]
    }
}

async function showErrorResult() {
    const codeInput = document.getElementById("errorCode").value.trim();
    const resultsDiv = document.getElementById("results");
    const inputDiv = document.getElementById("input");
    const codeOutput = document.getElementById("code");
    const issueOutput = document.getElementById("issue");
    const issueFix = document.getElementById("fix");
    const label = codeOutput.querySelector(".visually-hidden") || document.createElement("span");
    label.className = "visually-hidden";
    label.textContent = "Error code";
    function showError() {
        inputDiv.style.display = "none";
        resultsDiv.style.display = "block";
        codeOutput.replaceChildren(label, document.createTextNode("Error!"));
        issueOutput.innerHTML = "Invalid error code. Please enter a valid 6-digit error code.<br>(The error might not be filed yet, if you have any issue, please join the Discord server for support.)";
        issueFix.style.display = "none";
    }
    if (!codeInput || !/^(?!0+$)\d{1,6}$/.test(codeInput)) {
        showError();
        return undefined;
    }
    const [apiDesc,apiFix] = await getErrorWithAPI(codeInput);
    if (apiDesc !== null && apiFix !== null) {
        codeOutput.replaceChildren(label, document.createTextNode(codeInput));
        issueOutput.innerHTML = apiDesc;
        issueFix.innerHTML = apiFix ? apiFix : "No solution to this error code. It may be added soon.";
    } else {
        showError();
        return undefined;
    }
    inputDiv.style.display = "none";
    resultsDiv.style.display = "block";
}

function reseterrorcodeform() {
    document.getElementById("errorCode").value = "";
    document.getElementById("fix").innerText = "";
    document.getElementById("issue").innerText = "";
    document.getElementById("results").style.display = "none";
    document.getElementById("input").style.display = "block";
}

document.addEventListener("DOMContentLoaded", () => {
    const errorInput = document.getElementById("errorCode");
    const submitButton = document.getElementById("submitBtn");
    const resetButton = document.querySelector("[data-reset-error]");
    if (!errorInput || !submitButton) {
        return;
    }
    submitButton.addEventListener("click", showErrorResult);
    errorInput.addEventListener("keydown", event => {
        if (event.key === "Enter") {
            event.preventDefault();
            showErrorResult();
        }
    });
    if (resetButton) {
        resetButton.addEventListener("click", event => {
            event.preventDefault();
            reseterrorcodeform();
            errorInput.focus();
        });
    }
});
