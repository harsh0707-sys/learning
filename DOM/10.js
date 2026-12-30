const users = [
    {
        fullName: "Arjun Sharma",
        image: "https://randomuser.me/api/portraits/men/12.jpg",
        profession: "Web Developer",
        description: "Builds responsive and interactive websites.",
        tags: ["HTML", "CSS", "JavaScript"]
    },
    {
        fullName: "Priya Singh",
        image: "https://randomuser.me/api/portraits/women/15.jpg",
        profession: "UI/UX Designer",
        description: "Designs user-friendly websites and mobile apps.",
        tags: ["Figma", "UI Design", "Prototyping"]
    },
    {
        fullName: "Rahul Verma",
        image: "https://randomuser.me/api/portraits/men/32.jpg",
        profession: "Backend Developer",
        description: "Develops APIs and works with databases.",
        tags: ["Node.js", "Express.js", "MongoDB"]
    },
    {
        fullName: "Ananya Gupta",
        image: "https://randomuser.me/api/portraits/women/44.jpg",
        profession: "Data Analyst",
        description: "Analyzes data to find useful patterns.",
        tags: ["Python", "SQL", "Excel"]
    }
    
    
];
let sum ='';
users.forEach(function(val){
    sum = sum + `<div class="card">
            <img src="${val.image}" alt="">
            <h3>${val.fullName}</h3>
            <h4>${val.profession}</h4>
            <p>${val.description}</p>
            
        </div>`;
})

let main = document.querySelector('main');

main.innerHTML=sum;