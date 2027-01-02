/*
 * All editable site content lives here.
 * Entries marked `sample: true` are placeholders and show a "Sample" tag on the
 * site. Replace them with real content and delete the flag.
 */
window.MATCOM = {
  org: "Matcom",
  github: "https://github.com/matcomres",
  email: "kirand@matcomresearch.com", // Contact buttons open a Gmail draft to this address.

  // Where application forms (apply.html) are sent: the URL of a form service that accepts
  // file uploads. While this is empty, forms can be viewed but not submitted.
  applicationEndpoint: "",

  // Areas of interest, not a claim of funded or completed projects.
  areas: [
    { id: "inverse", name: "Inverse problems and scientific computing", short: "Stable methods for challenging problems with uncertain data.", body: "Research interests include nonlinear inverse problems, iterative regularization, numerical analysis and computational approaches to ill-posed problems.", questions: ["How can approximate solutions remain stable with noisy data?", "How should regularization and stopping rules be selected?", "How can numerical methods be evaluated reproducibly?"], art: "waves", hue: 188 },
    { id: "statistics", name: "Statistics and tensor computation", short: "Statistical estimation and tensor methods for complex data.", body: "Research interests include covariance estimation, shrinkage, high-dimensional statistics, tensor computation and applications in imaging.", questions: ["How can covariance be estimated from limited data?", "What structure can tensor methods capture?", "How can theoretical results be assessed in imaging applications?"], art: "spiral", hue: 152 },
    { id: "ai", name: "Mathematical AI and engineering", short: "Computational methods for vision and intelligent systems.", body: "Interests include computer vision, distributed computing and the careful design and evaluation of machine learning systems.", questions: ["How can vision systems work reliably with limited resources?", "How can models be evaluated beyond a single benchmark?", "What can mathematical analysis contribute to intelligent systems?"], art: "lissajous", hue: 268 }
  ],

  highlights: [
    { kicker: "Selected publication - Journal of Computational Algebra", title: "The tensor fingerprint of a finite group", text: "Hemant Sharma explores tensor products of representations as a way to study finite groups.", href: "https://doi.org/10.1016/j.jaca.2026.100058", art: "lattice", hue: 228 },
    { kicker: "Selected publication - Statistics & Probability Letters", title: "Tubal-scalar shrinkage of T-covariance tensors", text: "Rajakumar Jonganavar, Bhagya Athani and Hemant Sharma study shrinkage estimation for tensor covariance.", href: "https://doi.org/10.1016/j.spl.2026.111055", art: "spiral", hue: 152 },
    { kicker: "Selected publication - ETNA", title: "Iterative regularization for nonlinear inverse problems", text: "Ankit Singh studies stable approximate solutions to nonlinear ill-posed operator equations.", href: "https://doi.org/10.1553/etna_vol65s207", art: "waves", hue: 188 }
  ],

  publications: [
    { title: "The tensor fingerprint of a finite group: Definitions, computations, and open questions", authors: "Hemant Sharma", venue: "Journal of Computational Algebra, 21, 100058", year: 2027, area: "algebra", category: "Algebra and group theory", href: "https://doi.org/10.1016/j.jaca.2026.100058", description: "A computational approach to the tensor products of representations of finite groups." },
    { title: "Tubal-scalar shrinkage of T-covariance tensors: Invariance, exact oracles, and high-dimensional rates", authors: "Rajakumar Jonganavar, Bhagya Athani and Hemant Sharma", venue: "Statistics & Probability Letters, 243, 111055 (2027 issue)", year: 2027, area: "statistics", category: "Statistics and tensor computation", href: "https://doi.org/10.1016/j.spl.2026.111055", description: "A study of shrinkage estimation for T-covariance tensors, including invariance, oracle estimators and high-dimensional rates." },
    { title: "A simplified iterated Lavrentiev regularization method for nonlinear ill-posed monotone operator equations under a heuristic rule", authors: "Ankit Singh", venue: "Electronic Transactions on Numerical Analysis, 65, 207-225", year: 2026, area: "inverse", category: "Inverse problems and scientific computing", href: "https://doi.org/10.1553/etna_vol65s207", description: "An iterative regularization approach for stable approximate solutions of nonlinear ill-posed operator equations." }
  ],

  news: [],

  /*
   * Datasets (datasets.html), listed in this order.
   * download: link to the file. Either a file in this repository, e.g. "downloads/name.zip"
   *           (GitHub rejects files over 100 MB), or a full URL such as a Zenodo or GitHub release link.
   * paper:    link to the paper. "" shows "Paper coming soon"; leave the line out if there is none.
   * details:  optional short facts, e.g. ["CSV", "12 MB", "CC BY 4.0"]
   */
  datasets: [
    { name: "Indian Pines", description: "A hyperspectral scene of agricultural land, with original and corrected image data and ground-truth labels.", uses: "Land-cover classification, spectral analysis and hyperspectral image segmentation.", details: ["MAT files", "Ground truth included", "12.3 MB ZIP"], download: "downloads/indian-pines-hyperspectral.zip", source: "https://purr.purdue.edu/publications/1947/1" },
    { name: "Pavia University", description: "A hyperspectral image of an urban university area, accompanied by ground-truth labels.", uses: "Urban land-cover classification, feature extraction and comparing hyperspectral imaging methods.", details: ["MAT files", "Ground truth included", "34.8 MB ZIP"], download: "downloads/pavia-university-hyperspectral.zip", source: "https://www.ehu.eus/ccwintco/index.php/Hyperspectral_Remote_Sensing_Scenes" },
    { name: "Salinas", description: "A corrected hyperspectral image of an agricultural area, accompanied by ground-truth labels.", uses: "Crop and land-cover classification, dimensionality reduction and spectral analysis.", details: ["MAT files", "Ground truth included", "26.5 MB ZIP"], download: "downloads/salinas-hyperspectral.zip", source: "https://www.ehu.eus/ccwintco/index.php/Hyperspectral_Remote_Sensing_Scenes" },
    { name: "Foreman and Akiyo", description: "Two QCIF video sequences, Foreman and Akiyo, in Y4M format. Individual frames can also be used for image-processing experiments.", uses: "Video compression, motion estimation, denoising and frame reconstruction.", details: ["176 × 144", "Y4M", "15.5 MB ZIP"], download: "downloads/foreman-akiyo-qcif.zip", source: "https://media.xiph.org/video/derf/" },
    { name: "Video sequence collection", description: "Six Y4M sequences in two independent downloads. Part 1 contains Stefan, Mobile and Coastguard; part 2 contains Mother and Daughter, Hall Monitor and Carphone.", uses: "Video compression, motion estimation, denoising and frame-based image processing.", details: ["6 video sequences", "Y4M", "72.2 MB + 46.9 MB ZIP"], source: "https://media.xiph.org/video/derf/", downloads: [{ label: "Download part 1", href: "downloads/video-sequences-part-1.zip" }, { label: "Download part 2", href: "downloads/video-sequences-part-2.zip" }] }
  ],

  // Shown on each role page under "About the team". A role's `team` is one of these ids.
  teams: [
    { id: "research", name: "Research", about: "Researchers at Matcom explore mathematics, computation and related applications. They state problems precisely, prove what can be proved, and test the rest with computation." },
    { id: "engineering", name: "Engineering", about: "Engineers build the solvers, libraries and experiment tooling that the research depends on. They work on the same problems as the mathematicians, at the same table." },
    { id: "programmes", name: "Student programmes", about: "Student programmes bring people early in their careers into live research problems, working closely with a mentor from one of our research areas." },
    { id: "operations", name: "Operations", about: "Operations keeps the group running, so that researchers and engineers can spend their time on the work." }
  ],

  /*
   * Open roles (careers.html, and role.html?id=<id> for each one).
   * area:  optional research area id
   * apply: optional link to an application form hosted elsewhere. Without it, "Apply now"
   *        opens this site's own form, apply.html?id=<id>.
   * Forms for roles marked `sample: true` can be viewed but never submitted.
   */
  roles: []
};
