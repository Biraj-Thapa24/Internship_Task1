import React, { useState } from "react";
import { toast } from "react-toastify";
import ToastManager from "../Toasts/ToastManager";
import { validateForm } from "../utils/Validation";
import FormContainer from "../Form/FormContainer";
import FormActions from "../Form/FormActions";
import FormFields from "../Form/FormFields";
import DataTable from "../Table/DataTable";


let idCounter=1;

const Registration = () => {
  const roles=["Frontend Developer","Backend Developer","Fullstack Developer"];
  const skillsOptions=["React","Node.js","MongoDB","Express","Git","Docker"];

  const [formData,setFormData]=useState({name:"",age:"",dob:"",password:"",bio:"",role:"",skills:[]});
  const [errors,setErrors]=useState({});
  const [tableData,setTableData]=useState([]);

  const handleChange=(e)=>setFormData({...formData,[e.target.name]:e.target.value});
  const handleSkillsChange=(selected)=>setFormData({...formData,skills:selected});

  const handleSubmit=(e)=>{
    e.preventDefault();
    const validationErrors=validateForm(formData);
    setErrors(validationErrors);
    if(Object.keys(validationErrors).length===0){
      setTableData([...tableData,{...formData,id:idCounter++}]);
      toast.success("Form submitted!");
      setFormData({name:"",age:"",dob:"",password:"",bio:"",role:"",skills:[]});
    }
  };

  const handleDelete=(selectedIds)=>{
    setTableData(tableData.filter(row=>!selectedIds.includes(row.id)));
    toast.info(`${selectedIds.length} row(s) deleted`);
  };

  const handleCancel=()=>{ setFormData({name:"",age:"",dob:"",password:"",bio:"",role:"",skills:[]}); setErrors({}); };

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <FormContainer onSubmit={handleSubmit}>
        <h2 className="text-xl font-bold mb-4 text-center">Registration</h2>
        <FormFields formData={formData} errors={errors} handleChange={handleChange} handleSkillsChange={handleSkillsChange} roles={roles} skillsOptions={skillsOptions}/>
        <FormActions handleCancel={handleCancel}/>
      </FormContainer>

      <DataTable data={tableData} onDelete={handleDelete}/>

      <ToastManager/>
    </div>
  );
};

export default Registration;
