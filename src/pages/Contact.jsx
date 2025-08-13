import { useFormik } from 'formik';
import React from 'react'
import { toast } from 'react-toastify';
import * as Yup from "yup";


const Contact = () => {
const API = "http://10.10.1.214:5000";

async function postData(formData) {
  try{
      const response = await fetch(API + "/api/form/contact",{
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(formData),
      }
      );
      if(response.ok){
        const data  = await response.json();
        console.log("Response data:", data);
        toast.success(data.message);
      }
  }
  catch(error){
    toast.error("Error posting data");
    console.log("Error posting data:", error);
  }
}

  const formik = useFormik({
        initialValues: {
            name: "",
            email: "",
        },
        validationSchema: Yup.object({
            name: Yup.string()
            .max(15, "Must be 15 characters or less")
            .required("Required"),
            email: Yup.string()
            .max(15, "Must be 15 characters or less")
            .required("Required"),
        }),
        onSubmit: async (values) => {
          const data = await postData(values);
          formik.resetForm();
            console.log("Form data:", values);
        },
    });
  return (
    <div className='div2'>
    <form onSubmit={formik.handleSubmit}>
        <label htmlFor="name">Username</label>
        <input type="text" name="name" id="name" placeholder='userName'
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        value={formik.values.name}/>
        {formik.touched.name && formik.errors.name ? (
            <div className='error'>{formik.errors.name}</div>
        ) : null}
        <label htmlFor="email">Email Address</label>
        <input type="email" name="email" id="email" placeholder='email'required
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        value={formik.values.email}/>
        {formik.touched.email && formik.errors.email ? (
            <div className='address'>{formik.errors.email}</div>
        ) : null}

          <label htmlFor="message">Message</label>
        <input type="message" name="message" id="message" placeholder='message'required
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        value={formik.values.message}/>
        {formik.touched.message && formik.errors.message ? (
            <div className='message'>{formik.errors.message}</div>
        ) : null}
     
        <button type="submit">Send message</button>
    </form>
    </div>
  )
}

export default Contact
