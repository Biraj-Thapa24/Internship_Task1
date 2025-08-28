import React from "react";
import InputField from "../InputField/InputField";
import MultiLineField from "../MultiLineField/MultiLineField";
import SelectField from "../SelectField/SelectField";
import MultiSelectField from "../MultipleSelectField/MultipleSelectField";

const FormFields = ({
  formData,
  errors,
  handleChange,
  handleSkillsChange,
  roles,
  skillsOptions,
}) => {
  return (
    <>
      <InputField
        label="Name"
        name="name"
        value={formData.name}
        onChange={handleChange}
        error={errors.name}
        placeholder="Enter name"
      />
      <InputField
        label="Age"
        name="age"
        type="number"
        value={formData.age}
        onChange={handleChange}
        error={errors.age}
        placeholder="Enter age"
      />
      <InputField
        label="Date of Birth"
        name="dob"
        type="date"
        value={formData.dob}
        onChange={handleChange}
        error={errors.dob}
      />
      <InputField
        label="Password"
        name="password"
        type="password"
        value={formData.password}
        onChange={handleChange}
        error={errors.password}
        placeholder="Enter password"
      />
      <MultiLineField
        label="Bio"
        name="bio"
        value={formData.bio}
        onChange={handleChange}
        error={errors.bio}
      />
      <SelectField
        label="Role"
        name="role"
        value={formData.role}
        onChange={handleChange}
        options={roles}
        error={errors.role}
      />
      <MultiSelectField
        label="Skills"
        name="skills"
        values={formData.skills}
        onChange={handleSkillsChange}
        options={skillsOptions}
        error={errors.skills}
      />
    </>
  );
};

export default FormFields;
