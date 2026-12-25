import React from "react";
import Button from "../Elements/Button";
import CheckBox from "../Elements/CheckBox";
import LabeledInput from "../Elements/LabeledInput";
import { Link } from "react-router-dom";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";

const SignInSchema = Yup.object().shape({
  email: Yup.string().email("Email tidak valid").required("Email wajib diisi"),
  password: Yup.string().required("Password wajib diisi"),
});

function FormSignIn({ onSubmit }) {
  return (
    <>
      {/* form start */}
      <div className="mt-16">
        <Formik
          initialValues={{
            email: "",
            password: "",
            status: false,
          }}
          validationSchema={SignInSchema}
          onSubmit={async (values, { setSubmitting }) => {
            try {
              await onSubmit(values.email, values.password);
            } finally {
              setSubmitting(false);
            }
          }}
        >
          {({ isSubmitting }) => (
            <Form>
              <div className="mb-6">
                <Field name="email">
                  {({ field }) => (
                    <LabeledInput
                      {...field}
                      label="Email Address"
                      type="email"
                      placeholder="hello@example.com"
                      id="email"
                    />
                  )}
                </Field>
                <ErrorMessage
                  name="email"
                  component="div"
                  className="text-red-500 text-xs mt-1"
                />
              </div>
              <div className="mb-6">
                <Field name="password">
                  {({ field }) => (
                    <LabeledInput
                      {...field}
                      label="Password"
                      type="password"
                      placeholder="*************"
                      id="password"
                    />
                  )}
                </Field>
                <ErrorMessage
                  name="password"
                  component="div"
                  className="text-red-500 text-xs mt-1"
                />
              </div>
              <div className="mb-3">
                <Field name="status" type="checkbox">
                  {({ field }) => (
                    <CheckBox {...field} label="Keep me signed in" />
                  )}
                </Field>
              </div>
              <Button variant="bg-primary w-full text-white" type="submit">
                {isSubmitting ? "Loading..." : "Login"}
              </Button>
            </Form>
          )}
        </Formik>

        {/* divider */}
        <div className="my-9 px-7 flex flex-col justify-center items-center relative text-xs text-gray-03">
          <div className="border border-gray-05 w-full"></div>
          <div className="px-2 bg-special-mainBg absolute">or sign in with</div>
        </div>
        {/* divider end */}

        {/* sign in with google */}
        <div className="mb-8">
          <Button variant="bg-gray-05 text-gray-02 w-full" type="button">
            <span className="flex items-center justify-center">
              <svg
                className="h-6 w-6 mr-2"
                xmlns="http://www.w3.org/2000/svg"
                xmlnsXlink="http://www.w3.org/1999/xlink"
                viewBox="0 0 48 48"
                version="1.1"
              >
                <g id="Icons" stroke="none" strokeWidth="1" fill="none" fillRule="evenodd">
                  <path
                    fill="#EA4335"
                    d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
                  />
                  <path
                    fill="#4285F4"
                    d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
                  />
                  <path
                    fill="#34A853"
                    d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
                  />
                </g>
              </svg>
              <span>Continue with Google</span>
            </span>
          </Button>
        </div>
        {/* sign in with google end */}

        {/* link to register */}
        <div className="flex justify-center">
          <Link to="/register" className="text-primary text-sm font-bold">
            Create an account
          </Link>
        </div>
      </div>
      {/* form end */}
    </>
  );
}

export default FormSignIn;
