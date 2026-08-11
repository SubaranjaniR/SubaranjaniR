const subaranjani = {
    name: "Subaranjani R",
    location: "Mayiladuthurai, Tamil Nadu, India",
    degree: "B.Tech - Artificial Intelligence & Data Science",
    college: "Kongu Engineering College",
    graduation: "Expected 2027",
    cgpa: "8.39",

    stack: {
        languages: ["C", "Java", "JavaScript", "SQL"],
        backend: ["Node.js", "Express.js"],
        frontend: ["HTML", "CSS", "Bootstrap", "React.js"],
        mlAi: ["TensorFlow", "Keras", "scikit-learn", "OpenCV", "NumPy", "Pandas"],
        genAi: ["HuggingFace", "Diffusion Models"],
        databases: ["MongoDB", "MySQL"]
    },

    currentlyLearning: ["LLMs & NLP", "Advanced Deep Learning", "Cloud Deployment"],

    funFact: "I enjoy turning ML models into real, usable web applications 🚀",

    motto: function () {
        return "Learn. Build. Deploy. Repeat.";
    }
};

console.log(subaranjani.motto());
