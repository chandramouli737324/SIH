/* =====================================
   MOBILE MENU
===================================== */

function toggleMenu() {

    const nav = document.getElementById("navMenu");

    nav.classList.toggle("active");

}


/* =====================================
   IMAGE UPLOAD
===================================== */

const leafImage =
    document.getElementById("leafImage");

const previewImage =
    document.getElementById("previewImage");

const previewBox =
    document.getElementById("previewBox");

const dropArea =
    document.getElementById("dropArea");


let selectedFile = null;


/* File Selection */

leafImage.addEventListener(
    "change",
    function () {

        const file = this.files[0];

        handleImage(file);

    }
);


/* =====================================
   DRAG AND DROP
===================================== */

dropArea.addEventListener(
    "dragover",
    function (event) {

        event.preventDefault();

        dropArea.style.borderColor =
            "#078f37";

        dropArea.style.background =
            "#f0fff3";

    }
);


dropArea.addEventListener(
    "dragleave",
    function () {

        dropArea.style.borderColor =
            "#9bcba5";

        dropArea.style.background =
            "transparent";

    }
);


dropArea.addEventListener(
    "drop",
    function (event) {

        event.preventDefault();

        const file =
            event.dataTransfer.files[0];

        handleImage(file);

        dropArea.style.borderColor =
            "#9bcba5";

        dropArea.style.background =
            "transparent";

    }
);


/* =====================================
   IMAGE PREVIEW
===================================== */

function handleImage(file) {

    if (!file) {
        return;
    }


    if (!file.type.startsWith("image/")) {

        alert(
            "Please upload a valid image file."
        );

        return;

    }


    selectedFile = file;


    const reader =
        new FileReader();


    reader.onload =
        function (event) {

            previewImage.src =
                event.target.result;

            previewBox.style.display =
                "block";

        };


    reader.readAsDataURL(file);

}


/* =====================================
   AI DISEASE ANALYSIS
===================================== */

function analyzeDisease() {

    if (!selectedFile) {

        alert(
            "Please upload a crop leaf image first."
        );

        return;

    }


    const resultCard =
        document.getElementById("resultCard");


    /*
        FRONTEND DEMONSTRATION

        This sample result will later be replaced
        by the real CNN / Flask API response.
    */


    resultCard.innerHTML = `

        <div class="real-result">

            <img
                src="${previewImage.src}"
                class="result-leaf"
                alt="Uploaded Leaf"
            >


            <div class="result-information">

                <p><b>Crop:</b></p>

                <h3 class="crop-name">
                    Tomato
                </h3>


                <p class="detected-label">
                    Detected Disease:
                </p>

                <h3 class="disease-name">
                    Tomato Early Blight
                </h3>


                <div class="confidence">

                    <div>

                        <span>
                            Confidence
                        </span>

                        <strong>
                            94.62%
                        </strong>

                    </div>

                    <div class="confidence-circle">
                        94%
                    </div>

                </div>

            </div>

        </div>


        <div class="result-information-box">

            <h4>
                🔎 Symptoms
            </h4>

            <p>
                Small dark spots with concentric
                rings may appear on older leaves.
                Spots may turn yellow and cause
                the leaf to drop.
            </p>

        </div>


        <div class="result-information-box">

            <h4>
                🛡️ Preventive Measures
            </h4>

            <ul>

                <li>
                    Use disease-resistant varieties.
                </li>

                <li>
                    Maintain proper plant spacing
                    and good air circulation.
                </li>

                <li>
                    Avoid overhead watering and
                    keep fields clean.
                </li>

            </ul>

        </div>


        <div class="result-information-box">

            <h4>
                🌱 Recommended Treatment
            </h4>

            <ul>

                <li>
                    Remove and properly dispose
                    of infected leaves.
                </li>

                <li>
                    Use locally approved crop
                    protection practices.
                </li>

                <li>
                    Follow crop rotation and
                    balanced fertilization.
                </li>

            </ul>

        </div>


        <button
            class="green-btn"
            onclick="location.reload()"
        >

            Detect Another

        </button>

    `;

}


/* =====================================
   CONTACT FORM
===================================== */

function sendMessage(event) {

    event.preventDefault();


    alert(
        "Thank you! Your message has been submitted successfully."
    );


    event.target.reset();

}