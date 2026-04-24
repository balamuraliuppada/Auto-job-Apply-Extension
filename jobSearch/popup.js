document.getElementById("startBtn").addEventListener("click", () => {

    let job = document.getElementById("jobTitle").value;
    let filter = document.getElementById("timeFilter").value;

    let url =
`https://www.linkedin.com/jobs/search/?keywords=${job}&f_TPR=${filter}`;

    chrome.tabs.create({ url: url });

});