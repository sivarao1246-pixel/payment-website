(function () {
  "use strict";

  const STORAGE_KEYS = {
    student: "student",
    paymentAmount: "paymentAmount"
  };

  const studentTemplate = {
    name: "John Doe",
    dob: "2002-05-14",
    dept: "Computer Science",
    courseId: "CS2023",
    totalFees: 50000,
    fines: 500,
    paidFees: 30000
  };

  const formatCurrency = (value) => `₹${Number(value).toLocaleString("en-IN")}`;

  function getStudentFromStorage() {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.student);
      return saved ? JSON.parse(saved) : null;
    } catch (error) {
      console.error("Unable to read saved student details:", error);
      return null;
    }
  }

  function fetchDetails() {
    const regNoInput = document.getElementById("regNo");
    const studentInfo = document.getElementById("studentInfo");
    const info = studentInfo?.querySelector(".info");

    if (!regNoInput || !studentInfo || !info) return;

    const regNo = regNoInput.value.trim();
    if (!regNo) {
      alert("Please enter your registration number.");
      regNoInput.focus();
      return;
    }

    const student = {
      ...studentTemplate,
      regNo
    };
    student.remainingFees = student.totalFees + student.fines - student.paidFees;

    info.innerHTML = `
      <p><strong>Registration No:</strong> ${escapeHtml(student.regNo)}</p>
      <p><strong>Name:</strong> ${escapeHtml(student.name)}</p>
      <p><strong>DOB:</strong> ${escapeHtml(student.dob)}</p>
      <p><strong>Department:</strong> ${escapeHtml(student.dept)}</p>
      <p><strong>Course ID:</strong> ${escapeHtml(student.courseId)}</p>
      <p><strong>Total Fees:</strong> ${formatCurrency(student.totalFees)}</p>
      <p><strong>Fines:</strong> ${formatCurrency(student.fines)}</p>
      <p><strong>Paid Fees:</strong> ${formatCurrency(student.paidFees)}</p>
      <p><strong>Remaining Fees:</strong> ${formatCurrency(student.remainingFees)}</p>
    `;

    studentInfo.classList.remove("hidden");
    window.student = student;
  }

  function goToConfirm() {
    const amountInput = document.getElementById("payAmount");
    const student = window.student;

    if (!amountInput || !student) {
      alert("Please get the student details first.");
      return;
    }

    const amount = Number(amountInput.value);
    const remaining = Number(student.remainingFees);

    if (!Number.isFinite(amount) || amount <= 0 || amount > remaining) {
      alert(`Enter a valid amount up to ${formatCurrency(remaining)}`);
      amountInput.focus();
      return;
    }

    try {
      localStorage.setItem(STORAGE_KEYS.student, JSON.stringify(student));
      localStorage.setItem(STORAGE_KEYS.paymentAmount, String(amount));
      window.location.href = "confirm.html";
    } catch (error) {
      console.error("Unable to save payment details:", error);
      alert("Unable to continue. Please try again.");
    }
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>'"]/g, (character) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      "'": "&#39;",
      '"': "&quot;"
    }[character]));
  }

  function initIndexPage() {
    const getDetailsBtn = document.getElementById("getDetailsBtn");
    const proceedBtn = document.getElementById("proceedBtn");

    getDetailsBtn?.addEventListener("click", fetchDetails);
    proceedBtn?.addEventListener("click", goToConfirm);

    document.getElementById("regNo")?.addEventListener("keydown", (event) => {
      if (event.key === "Enter") fetchDetails();
    });

    document.getElementById("payAmount")?.addEventListener("keydown", (event) => {
      if (event.key === "Enter") goToConfirm();
    });
  }

  function initConfirmPage() {
    const confirmName = document.getElementById("confirmName");
    const confirmAmount = document.getElementById("confirmAmount");
    if (!confirmName || !confirmAmount) return;

    const student = getStudentFromStorage();
    const amount = localStorage.getItem(STORAGE_KEYS.paymentAmount);

    if (!student || !amount) {
      window.location.replace("index.html");
      return;
    }

    confirmName.textContent = student.name;
    confirmAmount.textContent = Number(amount).toLocaleString("en-IN");

    window.goToReceipt = () => {
      window.location.href = "receipt.html";
    };
  }

  function initReceiptPage() {
    const reg = document.getElementById("reg");
    const name = document.getElementById("name");
    const amountElement = document.getElementById("amount");
    if (!reg || !name || !amountElement) return;

    const student = getStudentFromStorage();
    const amount = localStorage.getItem(STORAGE_KEYS.paymentAmount);

    if (!student || !amount) {
      window.location.replace("index.html");
      return;
    }

    reg.textContent = student.regNo;
    name.textContent = student.name;
    amountElement.textContent = Number(amount).toLocaleString("en-IN");
  }

  initIndexPage();
  initConfirmPage();
  initReceiptPage();
})();
