document.addEventListener("DOMContentLoaded", function () {

    const newsInput = document.getElementById("newsInput");
    const charCount = document.getElementById("charCount");
    const clearButton = document.getElementById("clearButton");

    const newsForm = document.getElementById("newsForm");
    const analyzeButton = document.getElementById("analyzeButton");
    const buttonText = document.getElementById("buttonText");
    const spinner = document.getElementById("loadingSpinner");

    const loadingOverlay = document.getElementById("loadingOverlay");
    const loadingText = document.getElementById("loadingText");

    // =====================================
    // CHARACTER COUNTER
    // =====================================

    function updateCharacterCount() {

        if (!newsInput || !charCount) return;

        const currentLength = newsInput.value.length;
        const maxLength = newsInput.maxLength;

        charCount.textContent =
            `${currentLength} / ${maxLength} characters`;

        if (currentLength >= maxLength) {
            charCount.style.color = "#ef4444";
        } else if (currentLength > maxLength * 0.85) {
            charCount.style.color = "#d97706";
        } else {
            charCount.style.color = "#8993a7";
        }
    }

    if (newsInput) {

        newsInput.addEventListener("input", updateCharacterCount);

        updateCharacterCount();

    }

    // =====================================
    // CLEAR TEXT BUTTON
    // =====================================

    if (clearButton && newsInput) {

        clearButton.addEventListener("click", function () {

            newsInput.value = "";

            updateCharacterCount();

            newsInput.focus();

            // Small visual feedback
            clearButton.textContent = "Cleared ✓";

            setTimeout(() => {
                clearButton.textContent = "Clear Text";
            }, 1500);

        });

    }

    // =====================================
    // LOADING ANIMATION
    // =====================================

    const loadingMessages = [

        "Scanning text for credibility indicators...",

        "Examining suspicious language patterns...",

        "Analyzing words and expressions...",

        "Evaluating detected risk indicators...",

        "Preparing your analysis report..."

    ];

    let messageIndex = 0;
    let messageInterval = null;

    function startLoadingAnimation() {

        if (!loadingOverlay) return;

        // Show overlay
        loadingOverlay.classList.add("active");

        // Update button
        if (analyzeButton) {
            analyzeButton.disabled = true;
        }

        if (buttonText) {
            buttonText.textContent = "Analyzing News...";
        }

        if (spinner) {
            spinner.style.display = "inline-block";
        }

        // Change loading messages
        messageIndex = 0;

        if (loadingText) {
            loadingText.textContent = loadingMessages[0];
        }

        messageInterval = setInterval(function () {

            messageIndex =
                (messageIndex + 1) % loadingMessages.length;

            if (loadingText) {
                loadingText.textContent =
                    loadingMessages[messageIndex];
            }

        }, 1800);

    }

    function stopLoadingAnimation() {

        if (messageInterval) {
            clearInterval(messageInterval);
            messageInterval = null;
        }

        if (loadingOverlay) {
            loadingOverlay.classList.remove("active");
        }

        if (analyzeButton) {
            analyzeButton.disabled = false;
        }

        if (buttonText) {
            buttonText.textContent = "✦ Analyze News Now";
        }

        if (spinner) {
            spinner.style.display = "none";
        }

    }

    // =====================================
    // FORM SUBMISSION
    // =====================================

    let isSubmitting = false;

    if (newsForm) {

        newsForm.addEventListener("submit", function (event) {

            // Prevent duplicate submission
            if (isSubmitting) {
                event.preventDefault();
                return;
            }

            const news = newsInput
                ? newsInput.value.trim()
                : "";

            if (!news) {

                event.preventDefault();

                if (newsInput) {
                    newsInput.focus();
                }

                return;

            }

            isSubmitting = true;

            startLoadingAnimation();

            // Allow the browser to submit the form normally.
            // Django will process the request and return the result.

        });

    }

    // =====================================
    // SCROLL REVEAL ANIMATION
    // =====================================

    const revealElements = document.querySelectorAll(
        ".feature-card, .trending-card, .result-card, .detector-card"
    );

    revealElements.forEach(function (element) {
        element.classList.add("reveal");
    });

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(

            function (entries, observer) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("visible");

                        observer.unobserve(entry.target);

                    }

                });

            },

            {
                threshold: 0.12
            }

        );

        revealElements.forEach(function (element) {
            observer.observe(element);
        });

    } else {

        revealElements.forEach(function (element) {
            element.classList.add("visible");
        });

    }

    // =====================================
    // AUTOMATIC RESULTS SCROLL
    // =====================================

    const resultsSection = document.getElementById("results");

    if (resultsSection) {

        setTimeout(function () {

            resultsSection.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        }, 400);

    }

    // =====================================
    // RISK METER ANIMATION
    // =====================================

    const meter = document.querySelector(".meter");

    const meterValue = document.querySelector(
        ".meter-inner strong"
    );

    if (meter && meterValue) {

        const finalScore = Math.min(
            100,
            Math.max(
                0,
                parseFloat(meterValue.textContent) || 0
            )
        );

        meter.style.setProperty("--score", "0");

        if ("IntersectionObserver" in window) {

            const meterObserver = new IntersectionObserver(

                function (entries) {

                    entries.forEach(function (entry) {

                        if (entry.isIntersecting) {

                            const startTime = performance.now();
                            const duration = 1200;

                            function animateMeter(currentTime) {

                                const elapsed = currentTime - startTime;

                                const progress = Math.min(
                                    elapsed / duration,
                                    1
                                );

                                // Smooth ease-out
                                const eased =
                                    1 - Math.pow(1 - progress, 3);

                                const currentScore =
                                    Math.round(finalScore * eased);

                                meter.style.setProperty(
                                    "--score",
                                    currentScore
                                );

                                meterValue.textContent =
                                    currentScore + "%";

                                if (progress < 1) {
                                    requestAnimationFrame(animateMeter);
                                }

                            }

                            requestAnimationFrame(animateMeter);

                            meterObserver.unobserve(entry.target);

                        }

                    });

                },

                {
                    threshold: 0.3
                }

            );

            meterObserver.observe(meter);

        } else {

            meter.style.setProperty("--score", finalScore);

        }

    }

    // =====================================
    // SMOOTH NAVIGATION
    // =====================================

    document.querySelectorAll('a[href^="#"]').forEach(
        function (link) {

            link.addEventListener("click", function (event) {

                const targetId = this.getAttribute("href");

                if (!targetId || targetId === "#") return;

                const target = document.querySelector(targetId);

                if (target) {

                    event.preventDefault();

                    target.scrollIntoView({
                        behavior: "smooth",
                        block: "start"
                    });

                }

            });

        }
    );

    // =====================================
    // PAGE READY
    // =====================================

    console.log(
        "%c✦ TruthLens AI",
        "color: #635bff; font-size: 22px; font-weight: bold;"
    );

    console.log(
        "%cNews verification interface initialized successfully.",
        "color: #16a36a; font-size: 12px;"
    );

});
