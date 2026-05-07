import React from 'react'
import Card from './Components/Card';
import Navbar from './Components/Navbar';


const App = () => {
  const jobOpenings = [
    
      {
        "brandlogo": "https://www.gstatic.com/marketing-cms/assets/images/34/97/256eede64e73b4b62a43ce313200/g-3a-socialshare.png=n-w1440-h810-fcrop64=1,0000114effffee75-rw",
        "companyName": "Google",
        "datePosted": "2026-05-01",
        "post": "Software Engineer",
        "tag1": "Full Time",
        "tag2": "Mid Level",
        "pay": "₹25-35 LPA",
        "location": "Bangalore, India"
      },
      {
        "brandlogo": "https://1000logos.net/wp-content/uploads/2016/10/Amazon-logo-meaning.jpg",
        "companyName": "Amazon",
        "datePosted": "2026-05-02",
        "post": "Frontend Developer",
        "tag1": "Full Time",
        "tag2": "Junior Level",
        "pay": "₹10-18 LPA",
        "location": "Hyderabad, India"
      },
      {
        "brandlogo": "https://yt3.googleusercontent.com/qgSeLfJk2OKnQicVDvc_VSlSISmAmWVHYtmSTckcC_iUn7hVfpURctMAqoSz0u4xfER6rlKDBA=s900-c-k-c0x00ffffff-no-rj",
        "companyName": "Microsoft",
        "datePosted": "2026-05-03",
        "post": "Backend Developer",
        "tag1": "Full Time",
        "tag2": "Senior Level",
        "pay": "₹30-45 LPA",
        "location": "Noida, India"
      },
      {
        "brandlogo": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS9Ef7347Dp5fNMUaDUMhB3GdH48GOj3JUoDg&s",
        "companyName": "TCS",
        "datePosted": "2026-05-04",
        "post": "Java Developer",
        "tag1": "Full Time",
        "tag2": "Entry Level",
        "pay": "₹4-7 LPA",
        "location": "Pune, India"
      },
      {
        "brandlogo": "https://yt3.googleusercontent.com/obmBJEJqGwun7LiiHiX05azK5HJb5-TNY6tHFiJx5Me6JiSjoXlOwXyQ4z7HcphGJ8bl4laUgg=s900-c-k-c0x00ffffff-no-rj",
        "companyName": "Infosys",
        "datePosted": "2026-05-05",
        "post": "System Engineer",
        "tag1": "Full Time",
        "tag2": "Entry Level",
        "pay": "₹3-6 LPA",
        "location": "Chennai, India"
      },
      {
        "brandlogo": "https://play-lh.googleusercontent.com/0-sXSA0gnPDKi6EeQQCYPsrDx6DqnHELJJ7wFP8bWCpziL4k5kJf8RnOoupdnOFuDm_n=s256-rw",
        "companyName": "Flipkart",
        "datePosted": "2026-05-06",
        "post": "Product Manager",
        "tag1": "Full Time",
        "tag2": "Mid Level",
        "pay": "₹20-30 LPA",
        "location": "Bangalore, India"
      },
      {
        "brandlogo": "https://play-lh.googleusercontent.com/WDGsMRuVENnZPEpV4DEaXw12qtMY3em85xpmZqcXzeh0iT_eXFtAU9VUj-Z7xNQQd5DMqrkKSs9D0qbI1rlt",
        "companyName": "Paytm",
        "datePosted": "2026-05-06",
        "post": "Data Analyst",
        "tag1": "Full Time",
        "tag2": "Junior Level",
        "pay": "₹8-14 LPA",
        "location": "Noida, India"
      },
      {
        "brandlogo": "https://play-lh.googleusercontent.com/Zqv3j3gWCWrxuHW1VkRKNWso3beRsrwPCj58kG_Ile6iGGSf1YfkPYhKExXKY7_L0lU=w240-h480-rw",
        "companyName": "Zomato",
        "datePosted": "2026-05-07",
        "post": "UI/UX Designer",
        "tag1": "Contract",
        "tag2": "Mid Level",
        "pay": "₹6-12 LPA",
        "location": "Gurgaon, India"
      },
      {
        "brandlogo": "https://img.utdstc.com/icon/95e/674/95e674e35c459c890dd8c5338b679a40a82bf19fe1911bf74e72cb5bdbdd7ebc:200",
        "companyName": "Uber",
        "datePosted": "2026-05-07",
        "post": "DevOps Engineer",
        "tag1": "Full Time",
        "tag2": "Senior Level",
        "pay": "₹28-40 LPA",
        "location": "Hyderabad, India"
      },
      {
        "brandlogo": "data:image/png;base64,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",
        "companyName": "Adobe",
        "datePosted": "2026-05-08",
        "post": "QA Engineer",
        "tag1": "Full Time",
        "tag2": "Mid Level",
        "pay": "₹15-22 LPA",
        "location": "Noida, India"
      }
    ];
  return (
    <div className = 'parent'>
      {jobOpenings.map(function(elem , index){
         return <Card key = {index} company = {elem.companyName} datePosted = {elem.datePosted} post = {elem.post} tag1 = {elem.tag1} 
         tag2 = {elem.tag2} brandLogo = {elem.brandlogo} salary = {elem.pay} location = {elem.location}/>          
      })}
     </div>
  )
}

export default App