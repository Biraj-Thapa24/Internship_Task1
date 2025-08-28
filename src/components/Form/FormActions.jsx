import React from "react";
import Button from "../Button/Button";


const FormActions = ({ handleCancel }) => (
  <div className="flex gap-3 mt-4">
    <Button type="submit" label="Submit"/>
    <Button type="button" label="Cancel" onClick={handleCancel} variant="outline"/>
  </div>
);

export default FormActions;
