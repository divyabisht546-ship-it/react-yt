
import User from './components/user';

const App = () => {
    // const arr = [10, 20, 30, 40];
    // yehh jo nichee array haii yehh hamara hota haii json format maii
    // json kyaa haii yeh ek format haii jis format maii hamara data aata haii frontend to backend
    const arr=[
        {user:'shriji',age:8},{user:'shyam',age:9},{user:'shyama',age:8}];
//   arr.forEach(function(elem){
//     console.log(elem);
//   })
// object print only its one feature
// arr.forEach(function(elem){
//     console.log(elem.user);
// })

const jobs = [
  {
    logo: "https://logo.clearbit.com/google.com",
    company: "Google",
    datePosted: "5 days ago",
    post: "Frontend Developer",
    tag1: "Full-time",
    tag2: "Junior Level",
    pay: 45,
    location: "Mumbai, India"
  },
  {
    logo: "https://logo.clearbit.com/amazon.com",
    company: "Amazon",
    datePosted: "10 days ago",
    post: "Software Development Engineer",
    tag1: "Full-time",
    tag2: "Senior Level",
    pay: 60,
    location: "Bangalore, India"
  },
  {
    logo: "https://logo.clearbit.com/microsoft.com",
    company: "Microsoft",
    datePosted: "2 days ago",
    post: "React Developer",
    tag1: "Part-time",
    tag2: "Junior Level",
    pay: 40,
    location: "Hyderabad, India"
  },
  {
    logo: "https://logo.clearbit.com/meta.com",
    company: "Meta",
    datePosted: "7 days ago",
    post: "Full Stack Developer",
    tag1: "Full-time",
    tag2: "Senior Level",
    pay: 65,
    location: "London, UK"
  },
  {
    logo: "https://logo.clearbit.com/apple.com",
    company: "Apple",
    datePosted: "3 days ago",
    post: "iOS Developer",
    tag1: "Full-time",
    tag2: "Junior Level",
    pay: 50,
    location: "California, USA"
  },
  {
    logo: "https://logo.clearbit.com/netflix.com",
    company: "Netflix",
    datePosted: "12 days ago",
    post: "Backend Developer",
    tag1: "Full-time",
    tag2: "Senior Level",
    pay: 70,
    location: "Mumbai, India"
  },
  {
    logo: "https://logo.clearbit.com/nvidia.com",
    company: "NVIDIA",
    datePosted: "4 days ago",
    post: "Machine Learning Engineer",
    tag1: "Full-time",
    tag2: "Junior Level",
    pay: 55,
    location: "Pune, India"
  },
  {
    logo: "https://logo.clearbit.com/adobe.com",
    company: "Adobe",
    datePosted: "8 days ago",
    post: "UI/UX Developer",
    tag1: "Part-time",
    tag2: "Junior Level",
    pay: 38,
    location: "Noida, India"
  },
  {
    logo: "https://logo.clearbit.com/oracle.com",
    company: "Oracle",
    datePosted: "6 days ago",
    post: "Cloud Engineer",
    tag1: "Full-time",
    tag2: "Senior Level",
    pay: 58,
    location: "Bangalore, India"
  },
  {
    logo: "https://logo.clearbit.com/salesforce.com",
    company: "Salesforce",
    datePosted: "1 day ago",
    post: "Software Engineer Intern",
    tag1: "Part-time",
    tag2: "Junior Level",
    pay: 35,
    location: "Delhi, India"
  }
];
console.log(jobs);

    return (
        <div className="parent">
      {jobs.map(function(elem){
        return <Card company={elem.company}/>
      })}
        </div>
    );
};
export default App;