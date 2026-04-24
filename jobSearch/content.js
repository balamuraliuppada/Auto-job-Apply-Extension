setTimeout(() => {

    console.log("Bot Started");

    let jobs = document.querySelectorAll(".job-card-container");

    jobs.forEach((job, index) => {

        setTimeout(() => {

            job.click();

            setTimeout(() => {

                let applyBtn = document.querySelector(
                    '.jobs-apply-button'
                );

                if (applyBtn) {
                    applyBtn.click();
                    console.log("Applied");
                }

            }, 3000);

        }, index * 5000);

    });

}, 5000);