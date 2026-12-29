import "./model1.css";
import "./chatbot";

const root = document.querySelector<HTMLDivElement>("#model-app");

if (!root) {
  throw new Error("Model page root not found.");
}

root.innerHTML = `

<header class="m-navbar">

  <a href="/" class="m-brand">
    <span class="m-logo">N</span>

    <span>
      NAVYA<span class="brand-green">ROOP</span>
    </span>
  </a>

  <a href="/" class="back-link">
    <i class="fa-solid fa-arrow-left"></i>
    Back to Homepage
  </a>

</header>


<main>

  <!-- HERO SECTION -->

  <section class="m-hero">

    <div class="hero-content">

      <div class="m-breadcrumb">
        <a href="/">HOME</a>
        <span>/</span>
        AI MODELS
        <span>/</span>
        MODULE 01
      </div>

      <span class="m-tag">
        <i class="fa-solid fa-microchip"></i>
        MODEL 01 · IMAGE-BASED IDENTIFICATION
      </span>

      <h1>
        E-Waste
        <span>Identification</span>
      </h1>

      <p>
        A hybrid deep-learning research pipeline designed to
        identify electronic waste from normal waste using
        complementary visual features, uncertainty-aware
        decisions and supporting computer-vision modules.
      </p>

      <div class="hero-meta">

        <span class="m-status">
          <span class="status-dot"></span>
          FRONTEND INTERFACE READY
        </span>

        <span class="meta-note">
          <i class="fa-solid fa-flask"></i>
          Research Prototype
        </span>

      </div>

    </div>


    <div class="hero-side-card">

      <div class="hero-card-icon">
        <i class="fa-solid fa-recycle"></i>
      </div>

      <span class="hero-card-label">
        CORE TASK
      </span>

      <strong>Binary Classification</strong>

      <div class="hero-classes">

        <span>
          <i class="class-dot green"></i>
          E-Waste
        </span>

        <span>
          <i class="class-dot grey"></i>
          Normal Waste
        </span>

      </div>

    </div>

  </section>



  <!-- ARCHITECTURE -->

  <section class="architecture section-wrap">

    <div class="section-title">

      <span>01 / HYBRID MODEL ARCHITECTURE</span>

      <h2>
        Two Networks. One Classification Pipeline.
      </h2>

      <p>
        The hybrid implementation extracts visual features
        through two deep-learning backbones. Their feature
        representations are concatenated and passed to
        the binary classification layer.
      </p>

    </div>


    <div class="architecture-flow">

      <article class="arch-box input-arch">

        <span class="arch-step">INPUT</span>

        <div class="arch-icon">
          <i class="fa-regular fa-image"></i>
        </div>

        <h3>Waste Image</h3>

        <p>Image input</p>

      </article>


      <div class="arch-connector">
        <i class="fa-solid fa-chevron-right"></i>
      </div>


      <article class="arch-box">

        <span class="arch-step">BACKBONE 01</span>

        <div class="arch-icon">
          <i class="fa-solid fa-network-wired"></i>
        </div>

        <h3>EfficientNetV2-S</h3>

        <p>Visual feature extraction</p>

      </article>


      <div class="arch-plus">+</div>


      <article class="arch-box">

        <span class="arch-step">BACKBONE 02</span>

        <div class="arch-icon">
          <i class="fa-solid fa-cubes"></i>
        </div>

        <h3>ConvNeXtV2-Atto</h3>

        <p>Complementary features</p>

      </article>


      <div class="arch-connector">
        <i class="fa-solid fa-chevron-right"></i>
      </div>


      <article class="arch-box fusion-box">

        <span class="arch-step">FEATURE FUSION</span>

        <div class="arch-icon">
          <i class="fa-solid fa-layer-group"></i>
        </div>

        <h3>Feature Concatenation</h3>

        <p>Combined feature vector</p>

      </article>


      <div class="arch-connector">
        <i class="fa-solid fa-chevron-right"></i>
      </div>


      <article class="arch-box output-box">

        <span class="arch-step">OUTPUT</span>

        <div class="arch-icon">
          <i class="fa-solid fa-tags"></i>
        </div>

        <h3>Binary Classifier</h3>

        <p>E-Waste / Normal</p>

      </article>

    </div>


    <div class="architecture-note">

      <i class="fa-solid fa-circle-info"></i>

      <span>
        Architecture description follows the documented
        notebook implementation: feature concatenation,
        not learnable weighted fusion.
      </span>

    </div>

  </section>



  <!-- IMAGE ANALYSIS -->

  <section class="analysis-section">

    <div class="section-wrap">

      <div class="section-title">

        <span>02 / IMAGE ANALYSIS WORKSPACE</span>

        <h2>Upload & Identify Waste</h2>

        <p>
          Upload an image to preview it in the research
          interface. Live inference will be enabled when
          the Python model service is connected.
        </p>

      </div>


      <div class="analysis-layout">


        <!-- UPLOAD PANEL -->

        <section class="upload-panel panel">

          <div class="panel-heading">

            <div>

              <span class="small-label">
                STEP 01 · IMAGE INPUT
              </span>

              <h3>Upload Waste Image</h3>

            </div>

            <span class="input-number">01</span>

          </div>


          <input
            type="file"
            id="image-input"
            accept="image/png,image/jpeg,image/webp"
            hidden
          />


          <div
            class="drop-zone"
            id="drop-zone"
            tabindex="0"
            role="button"
            aria-label="Choose an image to upload"
          >

            <div class="upload-symbol">
              <i class="fa-solid fa-cloud-arrow-up"></i>
            </div>

            <h3>Drag & Drop Your Image</h3>

            <p>or select an image from your device</p>

            <button
              class="browse-button"
              id="browse-button"
              type="button"
            >
              Browse Image
              <i class="fa-solid fa-arrow-up-right-from-square"></i>
            </button>

            <small>
              PNG, JPG, WEBP · Maximum 10 MB
            </small>

          </div>


          <!-- IMAGE PREVIEW -->

          <div class="preview-area" id="preview-area" hidden>

            <div class="preview-image-wrap">

              <img
                id="image-preview"
                alt="Selected waste image preview"
              />

            </div>

            <div class="preview-info">

              <div class="file-details">

                <strong id="file-name">
                  Image selected
                </strong>

                <small id="file-size"></small>

              </div>

              <button
                id="remove-image"
                class="remove-button"
                type="button"
              >
                <i class="fa-regular fa-trash-can"></i>
                Remove
              </button>

            </div>

          </div>


          <button
            class="analyze-button"
            id="analyze-button"
            disabled
          >

            <span>Prepare Analysis</span>

            <i class="fa-solid fa-arrow-right"></i>

          </button>


          <p class="upload-note" id="upload-message">
            Upload an image to enable the analysis interface.
          </p>

        </section>



        <!-- RESULT PANEL -->

        <section class="result-panel panel">

          <div class="panel-heading">

            <div>

              <span class="small-label">
                STEP 02 · MODEL OUTPUT
              </span>

              <h3>Identification Result</h3>

            </div>

            <span
              class="result-indicator"
              id="result-indicator"
            >
              <span></span>
              WAITING
            </span>

          </div>


          <div class="empty-result" id="empty-result">

            <div class="result-illustration">
              <i class="fa-solid fa-chart-simple"></i>
            </div>

            <h3>Awaiting Image Analysis</h3>

            <p>
              Your model output will appear here after
              the Python inference backend is connected.
            </p>

            <div class="empty-result-hint">
              <i class="fa-solid fa-lock"></i>
              No prediction is generated in this frontend-only stage.
            </div>

          </div>


          <div class="pending-result" id="pending-result" hidden>

            <div class="pending-icon">
              <i class="fa-solid fa-check"></i>
            </div>

            <span class="pending-kicker">
              IMAGE INPUT VERIFIED
            </span>

            <h3>Image Successfully Loaded</h3>

            <p>
              The selected image is ready for the inference
              pipeline. The trained Python model is not
              connected yet.
            </p>

            <div class="pending-label">
              <i class="fa-solid fa-plug-circle-xmark"></i>
              PYTHON BACKEND INTEGRATION PENDING
            </div>

          </div>


          <div class="class-legend">

            <div>

              <span class="class-dot green"></span>

              <strong>E-Waste</strong>

              <small>Class 01</small>

            </div>

            <div>

              <span class="class-dot grey"></span>

              <strong>Normal Waste</strong>

              <small>Class 02</small>

            </div>

          </div>

        </section>

      </div>



      <!-- SUPPORTING MODULES -->

      <div class="pipeline-heading">

        <div>

          <span class="small-label">
            RESEARCH PIPELINE
          </span>

          <h3>Supporting Computer-Vision Components</h3>

        </div>

        <span class="pipeline-note">
          Availability depends on backend integration
        </span>

      </div>


      <div class="pipeline-grid">


        <!-- YOLO -->

        <article class="pipeline-card">

          <div class="pipeline-icon">
            <i class="fa-solid fa-crosshairs"></i>
          </div>

          <div class="pipeline-card-top">

            <span>MODULE A</span>

            <span class="module-status">
              Integration pending
            </span>

          </div>

          <h4>YOLO11n Object Detection</h4>

          <p>
            Experimental object-detection component for
            locating e-waste object categories in an image.
          </p>

          <small>
            Documented classes include ACs, compressors,
            computers, fridges, laptops, microwave and TV.
          </small>

        </article>



        <!-- SAM -->

        <article class="pipeline-card">

          <div class="pipeline-icon">
            <i class="fa-solid fa-object-group"></i>
          </div>

          <div class="pipeline-card-top">

            <span>MODULE B</span>

            <span class="module-status">
              Integration pending
            </span>

          </div>

          <h4>SAM Segmentation</h4>

          <p>
            Pretrained Segment Anything Model used with
            detection boxes as prompts to generate object masks.
          </p>

          <small>
            Notebook evaluation is preliminary and was
            tested on a small sample.
          </small>

        </article>



        <!-- GRAD CAM -->

        <article class="pipeline-card">

          <div class="pipeline-icon">
            <i class="fa-solid fa-fire"></i>
          </div>

          <div class="pipeline-card-top">

            <span>MODULE C</span>

            <span class="module-status">
              Integration pending
            </span>

          </div>

          <h4>Grad-CAM Explainability</h4>

          <p>
            Visual explanation component to highlight image
            regions influencing the EfficientNetV2-S branch.
          </p>

          <small>
            Branch-level visualization; not a complete
            explanation of the fused classifier.
          </small>

        </article>



        <!-- UNCERTAINTY -->

        <article class="pipeline-card">

          <div class="pipeline-icon">
            <i class="fa-solid fa-shield-halved"></i>
          </div>

          <div class="pipeline-card-top">

            <span>MODULE D</span>

            <span class="module-status">
              Integration pending
            </span>

          </div>

          <h4>Uncertainty-Aware Decision</h4>

          <p>
            Confidence and calibrated-threshold logic
            supports automatic acceptance or human-review routing.
          </p>

          <small>
            Expected decision states:
            AUTO_ACCEPT / HUMAN_REVIEW.
          </small>

        </article>

      </div>

    </div>

  </section>



  <!-- HUMAN FEEDBACK -->

  <section class="feedback-section section-wrap">

    <div class="feedback-copy">

      <span class="small-label">
        03 / HUMAN-IN-THE-LOOP LEARNING
      </span>

      <h2>
        Human Feedback & Model Improvement
      </h2>

      <p>
        When the inference service is connected, reviewers
        can verify a prediction or provide a corrected label.
        Verified feedback can then be collected for controlled
        dataset curation and future model improvement.
      </p>


      <div class="feedback-points">

        <span>
          <i class="fa-solid fa-circle-check"></i>
          Prediction verification
        </span>

        <span>
          <i class="fa-solid fa-circle-check"></i>
          Corrected label collection
        </span>

        <span>
          <i class="fa-solid fa-circle-check"></i>
          Controlled review workflow
        </span>

      </div>

    </div>


    <div class="feedback-card">

      <div class="feedback-card-icon">
        <i class="fa-solid fa-comments"></i>
      </div>

      <span class="small-label">
        FEEDBACK WORKFLOW
      </span>

      <h3>Review. Correct. Improve.</h3>

      <p>
        Human feedback controls will become active after
        prediction and data-storage services are integrated.
      </p>

      <span class="coming-label">
        NEXT INTEGRATION STAGE
      </span>

    </div>

  </section>



  <!-- NOTICE -->

  <section class="disclaimer-strip">

    <div class="section-wrap disclaimer-inner">

      <i class="fa-solid fa-circle-info"></i>

      <p>
        <strong>Research prototype notice:</strong>
        This page currently provides the frontend interface
        and image preview only. It does not run the trained
        classifier, YOLO detection, SAM segmentation or
        Grad-CAM in the browser.
      </p>

    </div>

  </section>

</main>



<!-- FOOTER -->

<footer class="m-footer">

  <a href="/" class="footer-brand">
    NAVYA<span>ROOP</span>
  </a>

  <span>
    Model 01 · E-Waste Identification
  </span>

  <span>
    AI Research Platform © 2026
  </span>

</footer>


<div
  class="toast"
  id="toast"
  role="status"
  aria-live="polite"
></div>

`;


// ELEMENTS

const input =
  document.querySelector<HTMLInputElement>("#image-input")!;

const dropZone =
  document.querySelector<HTMLDivElement>("#drop-zone")!;

const browseButton =
  document.querySelector<HTMLButtonElement>("#browse-button")!;

const previewArea =
  document.querySelector<HTMLDivElement>("#preview-area")!;

const preview =
  document.querySelector<HTMLImageElement>("#image-preview")!;

const fileName =
  document.querySelector<HTMLElement>("#file-name")!;

const fileSize =
  document.querySelector<HTMLElement>("#file-size")!;

const analyzeButton =
  document.querySelector<HTMLButtonElement>("#analyze-button")!;

const removeButton =
  document.querySelector<HTMLButtonElement>("#remove-image")!;

const message =
  document.querySelector<HTMLElement>("#upload-message")!;

const emptyResult =
  document.querySelector<HTMLElement>("#empty-result")!;

const pendingResult =
  document.querySelector<HTMLElement>("#pending-result")!;

const resultIndicator =
  document.querySelector<HTMLElement>("#result-indicator")!;

const toast =
  document.querySelector<HTMLElement>("#toast")!;


// STATE

let selectedFile: File | null = null;

let previewUrl: string | null = null;

let toastTimer: number | undefined;


// TOAST

function showToast(text: string): void {

  toast.textContent = text;

  toast.classList.add("toast-visible");

  if (toastTimer) {
    window.clearTimeout(toastTimer);
  }

  toastTimer = window.setTimeout(() => {

    toast.classList.remove("toast-visible");

  }, 3000);

}


// RESET RESULT

function resetResult(): void {

  emptyResult.hidden = false;

  pendingResult.hidden = true;

  resultIndicator.innerHTML =
    "<span></span> WAITING";

  resultIndicator.classList.remove("is-pending");

}


// CLEAR IMAGE

function clearImage(): void {

  selectedFile = null;

  input.value = "";

  if (previewUrl) {

    URL.revokeObjectURL(previewUrl);

    previewUrl = null;

  }

  preview.removeAttribute("src");

  previewArea.hidden = true;

  dropZone.hidden = false;

  analyzeButton.disabled = true;

  analyzeButton.innerHTML = `
    <span>Prepare Analysis</span>
    <i class="fa-solid fa-arrow-right"></i>
  `;

  resetResult();

  message.textContent =
    "Upload an image to enable the analysis interface.";

}


// HANDLE IMAGE

function handleFile(file: File | undefined): void {

  if (!file) return;

  const validTypes = [
    "image/jpeg",
    "image/png",
    "image/webp"
  ];

  if (!validTypes.includes(file.type)) {

    showToast("Please upload a JPG, PNG or WEBP image.");

    return;

  }

  if (file.size > 10 * 1024 * 1024) {

    showToast("Image size must be less than 10 MB.");

    return;

  }

  if (previewUrl) {

    URL.revokeObjectURL(previewUrl);

  }

  selectedFile = file;

  previewUrl = URL.createObjectURL(file);

  preview.src = previewUrl;

  fileName.textContent = file.name;

  fileSize.textContent =
    `${(file.size / 1024).toFixed(1)} KB`;

  dropZone.hidden = true;

  previewArea.hidden = false;

  analyzeButton.disabled = false;

  analyzeButton.innerHTML = `
    <span>Prepare Analysis</span>
    <i class="fa-solid fa-arrow-right"></i>
  `;

  resetResult();

  message.textContent =
    "Image successfully loaded. You can now prepare the analysis interface.";

}


// BROWSE BUTTON

browseButton.addEventListener("click", (event) => {

  event.stopPropagation();

  input.click();

});


// DROP ZONE CLICK

dropZone.addEventListener("click", (event: MouseEvent) => {

  const target = event.target as HTMLElement;

  if (target.closest("button")) return;

  input.click();

});


// KEYBOARD ACCESS

dropZone.addEventListener("keydown", (event: KeyboardEvent) => {

  if (event.key === "Enter" || event.key === " ") {

    event.preventDefault();

    input.click();

  }

});


// FILE CHANGE

input.addEventListener("change", () => {

  handleFile(input.files?.[0]);

});


// DRAG OVER

dropZone.addEventListener("dragover", (event: DragEvent) => {

  event.preventDefault();

  dropZone.classList.add("drag-active");

});


// DRAG LEAVE

dropZone.addEventListener("dragleave", (event: DragEvent) => {

  if (!dropZone.contains(event.relatedTarget as Node | null)) {

    dropZone.classList.remove("drag-active");

  }

});


// DROP IMAGE

dropZone.addEventListener("drop", (event: DragEvent) => {

  event.preventDefault();

  dropZone.classList.remove("drag-active");

  handleFile(event.dataTransfer?.files[0]);

});


// REMOVE IMAGE

removeButton.addEventListener("click", clearImage);


// PREPARE ANALYSIS

analyzeButton.addEventListener("click", () => {

  if (!selectedFile) return;

  emptyResult.hidden = true;

  pendingResult.hidden = false;

  resultIndicator.innerHTML =
    "<span></span> INPUT READY";

  resultIndicator.classList.add("is-pending");

  message.textContent =
    "Frontend check complete. Actual prediction requires the Python inference backend.";

  analyzeButton.innerHTML = `
    <span>Image Prepared</span>
    <i class="fa-solid fa-check"></i>
  `;

  showToast(
    "Image prepared. Connect the Python backend to generate real predictions."
  );

});


// CLEANUP

window.addEventListener("beforeunload", () => {

  if (previewUrl) {

    URL.revokeObjectURL(previewUrl);

  }

});