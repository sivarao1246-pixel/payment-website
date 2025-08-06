function fetchDetails() {
  const regNo = document.getElementById("regNo").value.trim();
  if (!regNo) return alert("Please enter your registration number.");

  const student = {
    regNo,
    name: "John Doe",
    dob: "2002-05-14",
    dept: "Computer Science",
    courseId: "CS2023",
    totalFees: 50000,
    fines: 500,
    paidFees: 30000,
  };
  student.remainingFees = student.totalFees + student.fines - student.paidFees;

  const infoDiv = document.querySelector("#studentInfo .info");
  infoDiv.innerHTML = `
    <p><strong>Registration No:</strong> ${student.regNo}</p>
    <p><strong>Name:</strong> ${student.name}</p>
    <p><strong>DOB:</strong> ${student.dob}</p>
    <p><strong>Department:</strong> ${student.dept}</p>
    <p><strong>Course ID:</strong> ${student.courseId}</p>
    <p><strong>Total Fees:</strong> ₹${student.totalFees}</p>
    <p><strong>Fines:</strong> ₹${student.fines}</p>
    <p><strong>Paid Fees:</strong> ₹${student.paidFees}</p>
    <p><strong>Remaining Fees:</strong> ₹${student.remainingFees}</p>
  `;

  document.getElementById("studentInfo").classList.remove("hidden");
  window.student = student;
}

function goToConfirm() {
  const amount = parseInt(document.getElementById("payAmount").value);
  const remaining = window.student.remainingFees;

  if (isNaN(amount) || amount <= 0 || amount > remaining) {
    return alert(`Enter a valid amount up to ₹${remaining}`);
  }

  localStorage.setItem("student", JSON.stringify(window.student));
  localStorage.setItem("paymentAmount", amount);
  window.location.href = "confirm.html";
}

document.getElementById("getDetailsBtn").onclick = fetchDetails;
document.getElementById("proceedBtn").onclick = goToConfirm;
