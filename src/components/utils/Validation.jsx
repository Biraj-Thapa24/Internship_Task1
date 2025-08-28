export const validateForm = (formData) => {
  const errors = {};
  if(!formData.name.trim()) errors.name="Name required";
  if(!formData.age) errors.age="Age required";
  else if(isNaN(formData.age) || formData.age<=0) errors.age="Age must be positive";
  if(!formData.dob) errors.dob="DOB required";
  if(!formData.password) errors.password="Password required";
  else if(formData.password.length<6) errors.password="Min 6 charcters";
  if(!formData.bio.trim()) errors.bio="Bio is required";
  if(!formData.role) errors.role="Role is required";
  if(!formData.skills.length) errors.skills="Select at least one skill";
  return errors;
};
