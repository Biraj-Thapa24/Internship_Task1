import React, { useState } from "react";
import { Formik, Form } from "formik";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import FormContainer from "../Form/FormContainer";
import FormActions from "../Form/FormActions";
import FormFields from "../Form/FormFields";
import DataTable from "../Table/DataTable";
import { registrationSchema } from "../utils/Validation";
import {
  roles,
  skillsOptions,
  registrationInitialValues,
} from "../../config/constants";
import { getNextId } from "../../config/constants";

const Registration = () => {
  const [tableData, setTableData] = useState([]);

const handleDelete = (selectedIds) => {
  setTableData((prev) => {
    const totalBefore = prev.length;
    const newData = prev.filter((row) => !selectedIds.includes(row.id));

    toast.info(
      `${selectedIds.length} out of ${totalBefore} ${
        totalBefore === 1 ? "item deleted" : "items deleted"
      }`
    );

    return newData;
  });
};

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <Formik
        initialValues={registrationInitialValues}
        validationSchema={registrationSchema}
        onSubmit={(values, { resetForm }) => {
          setTableData([...tableData, { ...values, id: getNextId() }]);
          toast.success("Form submitted successfully!");
          resetForm();
        }}
      >
        {({ values, errors, setFieldValue, handleReset }) => (
          <Form className="max-w-md mx-auto p-6 border rounded shadow bg-white">
            <FormContainer>
              <h2 className="text-xl font-bold mb-4 text-center">
                Registration
              </h2>

              <FormFields
                formData={values}
                errors={errors}
                handleChange={(e) => {
                  const { name } = e.target;
                  if (
                    name === "age" &&
                    (!values.name || values.name.length < 3)
                  )
                    return;
                  if (name === "dob" && !values.age) return;
                  if (name === "password" && !values.dob) return;
                  if (name === "bio" && !values.password) return;
                  if (name === "role" && !values.bio) return;

                  setFieldValue(name, e.target.value);
                }}
                handleSkillsChange={(skills) => {
                  if (!values.role) return;
                  setFieldValue("skills", skills);
                }}
                roles={roles}
                skillsOptions={skillsOptions}
              />

              <FormActions handleCancel={handleReset} />
            </FormContainer>
          </Form>
        )}
      </Formik>
      <DataTable data={tableData} onDelete={handleDelete} />
      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  );
};

export default Registration;
