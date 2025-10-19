// ...existing code...
import { useState } from 'react';

function PersonalDetailsForm() {
  const [name, setName] = useState("");

  // פונקציה שמופעלת בכל הקלדה
  const handleInputChange = (event) => {
    setName(event.target.value); // שומרת את הערך ב-state
    console.log("typing…", event.target.value); // מדפיסה לקונסול
  };

  // פונקציה שמופעלת כאשר הטופס נשלח
  const handleSubmit = (event) => {
    event.preventDefault(); // מונעת רענון עמוד
    alert("הטופס נשלח בהצלחה"); // מציגה את ההודעה
  };

  return (
    <form onSubmit={handleSubmit}>
      <label>
        שם:
        <input type="text" value={name} onChange={handleInputChange} />
      </label>
      <button type="submit">שלח</button>
    </form>
  );
}

export default PersonalDetailsForm;
// ...existing code...