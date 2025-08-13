import { useFormik } from 'formik';
import React from 'react'
import * as Yup from "yup";


const Login = () => {
    const formik = useFormik({
        initialValues: {
            userName: "",
            password: "",
        },
        validationSchema: Yup.object({
            userName: Yup.string()
            .max(15, "Must be 15 characters or less")
            .required("Required"),
            password: Yup.string()
            .max(8, "Must be 15 characters or less")
            .required("Required"),
        }),
        onSubmit: (values) => {
            alert(JSON.stringify(values, null, 2));
        },
    });
  return (
    <div className='div1'>
    <img className='imaage' width={150} height={150} src="https://images.unsplash.com/photo-1575936123452-b67c3203c357?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8aW1hZ2V8ZW58MHx8MHx8fDA%3D" alt="" />
    <h3 className='header'>John Doe</h3>
    <form onSubmit={formik.handleSubmit}>
        {/* <label htmlFor="userName">Username</label> */}
        <input type="text" name="userName" id="userName" placeholder='userName'
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        value={formik.values.userName}/>
        {formik.touched.userName && formik.errors.userName ? (
            <div className='error'>{formik.errors.userName}</div>
        ) : null}
        {/* <label htmlFor="password">Password</label> */}
         <input type="text" name="password" id="password" placeholder='password'
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        value={formik.values.password}/>
        {formik.touched.password && formik.errors.password ? (
            <div className='error'>{formik.errors.password}</div>
        ) : null}

        <button type="submit">Login</button>
        <p className='forgot'>Forgot username / password?</p>
    </form>
    </div>
  )
}

export default Login
