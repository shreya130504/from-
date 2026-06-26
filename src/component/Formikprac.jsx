import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";

function Formikprac() {
  const validationSchema = Yup.object({
    name: Yup.string().required("Name is required"),
    email: Yup.string()
      .email("Invalid email")
      .required("Email is required"),
    phone: Yup.string()
       .matches(/^[6-9]\d{9}$/, "Enter a valid 10-digit phone number")
      .required("Phone number is required"),
    password: Yup.string()
      .min(6, "Password must be at least 6 characters")
      .required("Password is required"),
  });

  return (
    <div className="min-h-screen flex items-center justify-center bg-blue-100">
      <div className="bg-white p-8 rounded-xl shadow-lg w-96">
        <h1 className="text-3xl font-bold text-center mb-6">
          Registration Form
        </h1>

        <Formik
          initialValues={{
            name: "",
            phone:"",
            email: "",
            password: "",
          }}
          validationSchema={validationSchema}
          onSubmit={(values) => {
            console.log(values);
            alert("Form Submitted Successfully");
          }}
        >
          <Form className="space-y-4">
            
            {/* Name */}
            <div>
              <label
                htmlFor="name"
                className="block mb-2 font-medium text-gray-700"
              >
                Name
              </label>

              <Field
                id="name"
                type="text"
                name="name"
                placeholder="Enter your name"
                className="w-full border p-3 rounded"
              />

              <ErrorMessage
                name="name"
                component="div"
                className="text-red-500 text-sm mt-1"
              />
            </div>

            {/* phone number  */}
            <div>
              <label
              htmlFor="Phone"
              className="block mb-2 font-medium text-gray-700">
                
                Phone number 
              </label>

              <Field
              id="phone"
              type="text"
              name="phone"
              placeholder="Enter your phone number"
              className="w-full border p-3 rounded"
              />
               <ErrorMessage
                name="phone"
                component="div"
                className="text-red-500 text-sm mt-1"
              />

            </div>

            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="block mb-2 font-medium text-gray-700"
              >
                Email
              </label>

              <Field
                id="email"
                type="email"
                name="email"
                placeholder="Enter your email"
                className="w-full border p-3 rounded"
              />

              <ErrorMessage
                name="email"
                component="div"
                className="text-red-500 text-sm mt-1"
              />
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="password"
                className="block mb-2 font-medium text-gray-700"
              >
                Password
              </label>

              <Field
                id="password"
                type="password"
                name="password"
                placeholder="Enter your password"
                className="w-full border p-3 rounded"
              />

              <ErrorMessage
                name="password"
                component="div"
                className="text-red-500 text-sm mt-1"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-blue-500 text-white p-3 rounded hover:bg-blue-600"
            >
              Submit
            </button>
          </Form>
        </Formik>
      </div>
    </div>
  );
}

export default Formikprac;