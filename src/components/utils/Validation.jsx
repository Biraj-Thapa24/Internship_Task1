import * as Yup from "yup";

export const registrationSchema = Yup.object({
  name: Yup.string()
    .min(3, "Name must be at least 3 characters")
    .required("Name is required"),

  age: Yup.number()
    .required("Age is required")
    .when("name", {
      is: (name) => !name || name.trim().length < 3,
      then: (schema) =>
        schema.test({
          test: () => false,
          message: "Please fill Name first",
        }),
    }),

  dob: Yup.date()
    .required("Date of Birth is required")
    .max(new Date(), "DOB cannot be in the future") 
    .when("age", {
      is: (age) => !age,
      then: (schema) =>
        schema.test({
          test: () => false,
          message: "Please fill Age first",
        }),
    }),

  password: Yup.string()
    .min(6, "Password must be at least 6 characters")
    .required("Password is required")
    .when("dob", {
      is: (dob) => !dob,
      then: (schema) =>
        schema.test({
          test: () => false,
          message: "Please fill DOB first",
        }),
    }),

  bio: Yup.string()
    .required("Bio is required")
    .when("password", {
      is: (password) => !password,
      then: (schema) =>
        schema.test({
          test: () => false,
          message: "Please fill Password first",
        }),
    }),

  role: Yup.string()
    .required("Role is required")
    .when("bio", {
      is: (bio) => !bio,
      then: (schema) =>
        schema.test({
          test: () => false,
          message: "Please fill Bio first",
        }),
    }),

  skills: Yup.array()
    .min(1, "Select at least one skill")
    .when("role", {
      is: (role) => !role,
      then: (schema) =>
        schema.test({
          test: () => false,
          message: "Please select Role first",
        }),
    }),
});
