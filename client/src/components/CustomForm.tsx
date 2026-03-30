import React from "react";

export const CustomForm = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
  };
  return (
    <form onSubmit={handleSubmit}>
      <input type="text" name="country" placeholder="country" />
      <input type="text" name="region" placeholder="region" />
      <input type="text" name="salary" placeholder="salary" />
    </form>
  );
};
