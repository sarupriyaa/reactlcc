import { ToastContainer, toast } from 'react-toastify';
const Form = () =>{
  const handleSubmit = (e) => {
    e.preventDefault();
    // alert("Form submitted");
    toast.success("Form Submitted !")

    const fname = e.target.fname.value;
    const lname = e.target.lname.value;
    const email = e.target.email.value;
    const dob = e.target.dob.value;
     const date = new Date().getFullYear();
     const inputYear = new Date(dob).getFullYear();
     const password = e.target.password.value;
    const confirmPassword = e.target.confirmPassword.value;
    const gender = e.target.gender.value;




    console.log(fname);
    console.log(lname);
    console.log(email);
    console.log(password);
    console.log(confirmPassword);
    console.log(gender);
    console.log(dob);


    if(password !== confirmPassword){
      // alert("Password and confirm password not matched")
      toast.error("Passwords do not match!");
    }

    if(password.length < 8){
      // console.log("You must have at least 8 characters");
      toast.error("You must have at least 8 characters")
    }

    
         if(date - inputYear < 18){
      toast.error("Must be more than 18 years.");
      return;
     }
    

     
   // const age = new Date().getFullYear() - new Date(dob).getFullYear();
   //if(age < 18  ){
   // toast.error("You must be at least 18 years old.")
   //}

  }
// function Form() {


  return (
    <>
    <div className="container">
      <h1>Registration</h1>
      <form action="" onSubmit={handleSubmit}>
        <label htmlFor="">First Name:</label><br />
        <input type="text" name="fname" id="" placeholder='First name' /><br /><br />
        <label htmlFor="">Last Name:</label><br />
        <input type="text" name="lname" id="" placeholder='Last name' /><br /><br />
        <label htmlFor="">Email:</label><br />
        <input type="text" name="email" id="" placeholder='Email' /><br /><br />
        <label htmlFor="">Password:</label><br />
        <input type="text" name="password" id="" placeholder="Password" /><br /><br />
        <input type="text" name="confirmPassword" id="" placeholder="Confirm Password" required /><br /><br />
        <label htmlFor="">Date of birth:</label><br />
        <input type="date" name="dob" id="" placeholder='dd/mm/yy' /><br /><br />
        <label htmlFor="">Gender:</label><br />
        <input type="radio" name="gender" id="" value="male" />Male 
        <input type="radio" name="gender" value="female" id="" />Female <br /><br />
        <textarea name="" id="message">Message</textarea><br />
        <button>Submit</button>
        {/* <input type="submit" value={Submit} id="" /> */}

        {/* <span><input type="text" placeholder='First Name' /> 
        <input type="text" placeholder='Last Name' /><br /><br />
        <input type="email" name="" id="" placeholder='Email' />
        <input type="date" placeholder='dd/mm/yy' /><br /><br />
        <input type="text" placeholder='Phone' /><br /><br /></span>
        <span className="gender">
        <input type="radio" name='g' /><span className="male">Male</span>
        <input type="radio" name='g' /><span className="female">Female</span>
        </span>
      <span><br /><br />
      <input type="text" placeholder='Address' className='add' /><br /><br />
      <input type="submit" value="Submit" className='submit'/>
      </span>
         */}
      </form>
      </div>
      </>
  )
//}
}


export default Form