/*
 * All editable site content lives here.
 * Entries marked `sample: true` are placeholders and show a "Sample" tag on the
 * site. Replace them with real content and delete the flag.
 */
window.MATCOM = {
  org: "Matcom Research",
  github: "https://github.com/matcomres",
  email: "", // e.g. "hello@example.org" — when set, contact buttons become mailto links

  // Where application forms (apply.html) are sent: the URL of a form service that accepts
  // file uploads. While this is empty, forms can be viewed but not submitted.
  applicationEndpoint: "",

  // art: rose | lissajous | attractor | waves | spiral | lattice     hue: 0-360
  areas: [
    {
      id: "foundations",
      name: "Mathematical foundations of learning",
      short: "Why learning systems generalise, and when they provably cannot.",
      body: "We study learning as a mathematical object: the geometry of loss landscapes, the dynamics of training, and the limits of what can be inferred from finite data. The goal is theory sharp enough to guide practice.",
      questions: ["What makes a model generalise?", "Which guarantees survive at scale?", "How does structure in data shape what is learnable?"],
      art: "attractor", hue: 228
    },
    {
      id: "optimization",
      name: "Optimisation and algorithms",
      short: "Faster, more reliable methods for problems with hard structure.",
      body: "From convex analysis to combinatorial search, we design algorithms with guarantees, and we look for the structure that makes an intractable problem tractable in the cases that matter.",
      questions: ["Where do worst-case bounds mislead?", "Can learned heuristics keep their guarantees?", "What is the right notion of problem difficulty?"],
      art: "lissajous", hue: 268
    },
    {
      id: "scientific-computing",
      name: "Scientific computing",
      short: "Numerical methods and simulation for the physical world.",
      body: "We build solvers and surrogates for differential equations and large simulations, combining classical numerical analysis with learned components while keeping stability and error under control.",
      questions: ["When can a learned surrogate be trusted?", "How do we preserve conservation laws?", "What accuracy is worth what compute?"],
      art: "waves", hue: 188
    },
    {
      id: "probability",
      name: "Probability and statistics",
      short: "Reasoning under uncertainty, with honest error bars.",
      body: "Uncertainty quantification, high-dimensional inference and stochastic processes. We want methods that say how confident they are, and are right about it.",
      questions: ["How should a model express doubt?", "What can be inferred in high dimensions?", "How do we test claims made by complex models?"],
      art: "spiral", hue: 152
    },
    {
      id: "ai-for-math",
      name: "AI for mathematics",
      short: "Machines as collaborators in conjecture and proof.",
      body: "We explore how learning systems can search for patterns, propose conjectures and assist with formal proof, and how mathematicians can verify and build on what they produce.",
      questions: ["Can a model find a pattern a human missed?", "How do we check machine-found proofs?", "What does useful mathematical intuition look like in a machine?"],
      art: "rose", hue: 318
    },
    {
      id: "discrete",
      name: "Discrete mathematics and computation",
      short: "Graphs, codes and complexity: the combinatorial core.",
      body: "Graph theory, coding theory and computational complexity underpin much of modern computing. We work on the open questions and on the applications they unlock.",
      questions: ["Which structures force hardness?", "How far can randomness be removed?", "What do extremal objects look like?"],
      art: "lattice", hue: 28
    }
  ],

  highlights: [
    {
      kicker: "Published research · Journal of Computational Algebra",
      title: "The tensor fingerprint of a finite group",
      text: "A computational approach to studying finite groups through the tensor products of their representations.",
      href: "https://doi.org/10.1016/j.jaca.2026.100058", art: "lattice", hue: 228
    },
    {
      kicker: "Published research · Statistics & Probability Letters",
      title: "Tubal-scalar shrinkage of T-covariance tensors",
      text: "Exploring invariant shrinkage methods and high-dimensional theory for tensor covariance estimation.",
      href: "https://doi.org/10.1016/j.spl.2026.111055", art: "spiral", hue: 152
    },
    {
      sample: true,
      kicker: "Research",
      title: "A geometric view of how training finds simple solutions",
      text: "Tracing the path an optimiser takes through a loss landscape, and what that path says about generalisation.",
      href: "research.html#foundations", art: "attractor", hue: 228
    },
    {
      sample: true,
      kicker: "Method",
      title: "Stable learned solvers for stiff differential equations",
      text: "Pairing a classical integrator with a learned correction, with error bounds that hold.",
      href: "research.html#scientific-computing", art: "waves", hue: 188
    },
    {
      sample: true,
      kicker: "Collaboration",
      title: "Searching for counterexamples in extremal graph theory",
      text: "Using guided search to test open conjectures on small graphs.",
      href: "research.html#ai-for-math", art: "rose", hue: 318
    }
  ],

  publications: [
    {
      title: "The Tensor Fingerprint of a Finite Group: Definitions, Computations, and Open Questions",
      authors: "Hemant Sharma", venue: "Journal of Computational Algebra, 21, 100058", year: 2027,
      area: "discrete", href: "https://doi.org/10.1016/j.jaca.2026.100058",
      description: "This paper introduces a tensor fingerprint built from the representation theory of finite groups. It combines theoretical results with computations to explore how the fingerprint captures group structure and where its limitations lie."
    },
    {
      title: "Tubal-scalar shrinkage of T-covariance tensors: Invariance, exact oracles, and high-dimensional rates",
      authors: "Rajakumar Jonganavar, Bhagya Athani and Hemant Sharma", venue: "Statistics & Probability Letters, 111055", year: 2026,
      area: "probability", href: "https://doi.org/10.1016/j.spl.2026.111055",
      description: "This paper studies shrinkage estimation for T-covariance tensors, focusing on invariance, exact oracle estimators and rates in high-dimensional settings."
    },
    { sample: true, title: "Implicit bias of gradient methods on overparameterised models", authors: "Matcom Research", venue: "Preprint", year: 2026, area: "foundations", href: "#" },
    { sample: true, title: "Error-controlled neural surrogates for parabolic PDEs", authors: "Matcom Research", venue: "Preprint", year: 2026, area: "scientific-computing", href: "#" },
    { sample: true, title: "Instance-dependent bounds for first-order methods", authors: "Matcom Research", venue: "Preprint", year: 2026, area: "optimization", href: "#" },
    { sample: true, title: "Calibrated uncertainty for high-dimensional regression", authors: "Matcom Research", venue: "Preprint", year: 2025, area: "probability", href: "#" },
    { sample: true, title: "Guided search for counterexamples in extremal combinatorics", authors: "Matcom Research", venue: "Preprint", year: 2025, area: "ai-for-math", href: "#" },
    { sample: true, title: "Derandomising a family of expander constructions", authors: "Matcom Research", venue: "Preprint", year: 2025, area: "discrete", href: "#" },
    { sample: true, title: "Autoformalisation as a retrieval problem", authors: "Matcom Research", venue: "Technical report", year: 2025, area: "ai-for-math", href: "#" },
    { sample: true, title: "Sharp generalisation bounds from loss-landscape geometry", authors: "Matcom Research", venue: "Technical report", year: 2024, area: "foundations", href: "#" }
  ],

  news: [
    { sample: true, date: "2026-11-12", tag: "Announcement", title: "Introducing Matcom Research", href: "about.html" },
    { sample: true, date: "2026-10-28", tag: "Research", title: "Our research agenda: six open directions", href: "research.html" },
    { sample: true, date: "2026-10-03", tag: "Community", title: "Open problems we would like help with", href: "publications.html" }
  ],

  /*
   * Datasets (datasets.html), listed in this order.
   * download: link to the file. Either a file in this repository, e.g. "downloads/name.zip"
   *           (GitHub rejects files over 100 MB), or a full URL such as a Zenodo or GitHub release link.
   * paper:    link to the paper. "" shows "Paper coming soon"; leave the line out if there is none.
   * details:  optional short facts, e.g. ["CSV", "12 MB", "CC BY 4.0"]
   */
  datasets: [
    { sample: true, name: "Loss Landscape Trajectories", description: "Training paths of small neural networks, recorded step by step, for studying how optimisers move through a loss landscape.", details: [], download: "", paper: "" },
    { sample: true, name: "Parabolic PDE Benchmark", description: "Reference solutions to parabolic differential equations, for testing the accuracy and stability of learned solvers.", details: [], download: "", paper: "" },
    { sample: true, name: "Small Extremal Graphs", description: "Graphs that are extremal for a range of forbidden subgraphs, for testing conjectures and guided search methods.", details: [], download: "", paper: "" }
  ],

  // Shown on each role page under "About the team". A role's `team` is one of these ids.
  teams: [
    { id: "research", name: "Research", about: "Researchers at Matcom Research work across six areas, from the foundations of learning to discrete mathematics. They state problems precisely, prove what can be proved, and test the rest with computation." },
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
  roles: [
    {
      sample: true, id: "ai-research-engineer", title: "AI Research Engineer",
      team: "engineering", area: "foundations", location: "On-site", type: "Full-time", apply: "",
      about: "You will work with researchers to turn ideas about how models learn into working experiments, and turn the results into code others can use.",
      duties: ["Implement new model architectures and training methods from papers and from our own research", "Design and run experiments, including the ablations that show why a method works", "Release clean, reproducible code alongside our papers"],
      fit: ["Strong Python skills and experience with PyTorch or JAX", "A good grasp of the mathematics behind machine learning", "Care in checking results before trusting them"],
      bonus: ["Experience with distributed training", "Contributions to published research or open-source machine learning projects"]
    },
    {
      sample: true, id: "ml-engineer", title: "ML Engineer",
      team: "engineering", location: "Remote", type: "Full-time", apply: "",
      about: "You will build and run the systems that train, evaluate and serve our models, so that research results hold up in everyday use.",
      duties: ["Build reliable pipelines for data, training and evaluation", "Make models faster and cheaper to train and run", "Monitor deployed models, and find the cause when their behaviour changes"],
      fit: ["Experience taking machine learning models from prototype to production", "Solid software engineering habits, including testing and code review", "Experience with PyTorch, JAX or a similar framework"],
      bonus: ["Experience with Kubernetes or cloud infrastructure", "Experience with GPU performance profiling"]
    },
    {
      sample: true, id: "data-scientist", title: "Data Scientist",
      team: "research", area: "probability", location: "Remote", type: "Full-time", apply: "",
      about: "You will design the analyses that tell us what our data and experiments do, and do not, support.",
      duties: ["Analyse experimental results and quantify their uncertainty", "Design experiments and evaluations with sound statistics", "Prepare and document datasets for research and public release"],
      fit: ["A strong grounding in statistics and experimental design", "Fluency in Python or R, and in SQL", "The ability to explain findings clearly, including their limits"],
      bonus: ["Experience with Bayesian methods or causal inference", "Experience working with scientific data"]
    },
    {
      sample: true, id: "research-scientist-foundations", title: "Research Scientist, Foundations of Learning",
      team: "research", area: "foundations", location: "On-site", type: "Full-time", apply: "",
      about: "You will develop theory that explains why learning systems generalise and where they fail, and test it against real training runs.",
      duties: ["Set and pursue a research agenda on generalisation, training dynamics or the limits of inference", "Prove results, and design experiments that could show them to be wrong", "Write papers and release the code behind them"],
      fit: ["A research record in mathematics, statistics, computer science or a related field", "Comfort moving between proofs and numerical experiments", "Clear writing, including about what is not yet known"],
      bonus: ["Experience training models at scale", "Work in high-dimensional probability or optimisation"]
    },
    {
      sample: true, id: "research-scientist-ai-for-mathematics", title: "Research Scientist, AI for Mathematics",
      team: "research", area: "ai-for-math", location: "Remote", type: "Full-time", apply: "",
      about: "You will build systems that search for patterns, propose conjectures and assist with formal proof, together with the mathematicians who use them.",
      duties: ["Design learning and search methods for mathematical discovery", "Connect models to proof assistants so that results can be checked", "Choose open problems where a machine could make a real difference"],
      fit: ["A research background in machine learning, mathematics or both", "Strong programming skills in Python or a similar language", "Interest in how mathematicians actually work"],
      bonus: ["Experience with Lean, Rocq or Isabelle", "Published work in combinatorics, algebra or number theory"]
    },
    {
      sample: true, id: "research-engineer-scientific-computing", title: "Research Engineer, Scientific Computing",
      team: "engineering", area: "scientific-computing", location: "On-site", type: "Full-time", apply: "",
      about: "You will turn new numerical methods into solvers that are fast, stable and usable by other people.",
      duties: ["Implement and benchmark solvers for differential equations", "Combine classical integrators with learned components while keeping error under control", "Maintain open-source releases, with documentation and tests"],
      fit: ["Experience writing numerical software", "Working knowledge of numerical analysis", "Care for reproducible results"],
      bonus: ["GPU or distributed computing experience", "Contributions to open-source scientific libraries"]
    },
    {
      sample: true, id: "software-engineer-research-tools", title: "Software Engineer, Research Tools",
      team: "engineering", location: "Remote", type: "Full-time", apply: "",
      about: "You will build the shared tools researchers use to run experiments, track results and publish code and data.",
      duties: ["Build and run tooling for experiments and data", "Work with researchers to find and remove what slows them down", "Prepare code and datasets for public release"],
      fit: ["Experience building and maintaining software that others rely on", "Good judgement about what to build and what to leave out", "Willingness to learn the research well enough to support it"],
      bonus: ["Experience in a research setting", "Experience running compute clusters"]
    },
    {
      sample: true, id: "postdoctoral-researcher-probability", title: "Postdoctoral Researcher, Probability and Statistics",
      team: "research", area: "probability", location: "On-site", type: "Fixed-term", apply: "",
      about: "You will work on uncertainty quantification and high-dimensional inference, with room to develop your own direction.",
      duties: ["Carry out original research, alone and with others", "Publish and present the results", "Help to mentor students and interns"],
      fit: ["A PhD, completed or close to completion, in statistics, probability or a related field", "Evidence of independent research", "Interest in methods that report their own confidence honestly"],
      bonus: ["Experience with applied inference problems"]
    },
    {
      sample: true, id: "research-intern-discrete-mathematics", title: "Research Intern, Discrete Mathematics",
      team: "programmes", area: "discrete", location: "On-site", type: "Internship", apply: "",
      about: "You will take on a focused problem in graph theory, coding theory or complexity with a mentor, and write up what you find.",
      duties: ["Work on one well-defined research problem", "Use computation to explore examples and test conjectures", "Present your results to the group"],
      fit: ["Current study in mathematics, computer science or a related subject", "A solid grounding in proof and combinatorics", "Some programming experience"],
      bonus: ["A previous research project"]
    },
    {
      sample: true, id: "research-intern-optimisation", title: "Research Intern, Optimisation and Algorithms",
      team: "programmes", area: "optimization", location: "Remote", type: "Internship", apply: "",
      about: "You will study how algorithms behave on the problems that matter in practice, and where worst-case bounds mislead.",
      duties: ["Implement and compare optimisation methods", "Look for structure that explains the results", "Document the work so that others can build on it"],
      fit: ["Current study in mathematics, computer science or a related subject", "Coursework in optimisation or algorithms", "Programming experience in Python, Julia or C++"],
      bonus: ["Experience with solvers or competitive programming"]
    },
    {
      sample: true, id: "research-operations-lead", title: "Research Operations Lead",
      team: "operations", location: "On-site", type: "Full-time", apply: "",
      about: "You will run the day-to-day work that lets a small research group stay focused, from hiring and events to collaborations.",
      duties: ["Coordinate hiring, onboarding and visitors", "Organise seminars and workshops", "Support collaborations with other research groups"],
      fit: ["Experience running operations in a research, academic or technical setting", "Organised, clear communication", "Comfort building simple processes from nothing"],
      bonus: ["Experience with grants or research partnerships"]
    }
  ]
};
