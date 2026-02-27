<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Smart School Admin | Home</title>
<link rel="stylesheet" href="style.css">
</head>

<body>

<!-- ================= HEADER ================= -->
<header>
    <div class="logo">Smart School Admin</div>
    <nav>
        <a href="home.html">Home</a>
        <a href="about.html">About</a>
        <a href="admin-login.html">Admin</a>
        <a href="teacher-login.html">Teacher</a>
        <a href="student-login.html">Student</a>
    </nav>
</header>

<!-- ================= HERO SECTION ================= -->
<section class="hero">
    <div class="hero-content">
        <h1>Welcome to Smart School Administration System</h1>
        <p>Managing students, teachers and academic performance efficiently.</p>
        <button onclick="scrollToSection()">Explore More</button>
    </div>
</section>

<!-- ================= ABOUT SECTION ================= -->
<section class="about" id="about">
    <h2>About Our School</h2>
    <p>
        Our school administration system is designed to simplify management of students,
        teachers, academic records and communication.
    </p>
</section>

<!-- ================= MISSION & VISION ================= -->
<section class="mission-vision">
    <div class="box">
        <h3>Our Mission</h3>
        <p>To provide quality education supported by smart digital management.</p>
    </div>

    <div class="box">
        <h3>Our Vision</h3>
        <p>To become a leading institution in academic excellence and innovation.</p>
    </div>
</section>

<!-- ================= STATISTICS ================= -->
<section class="stats">
    <div class="stat-box">
        <h2 id="studentsCount">0</h2>
        <p>Students</p>
    </div>

    <div class="stat-box">
        <h2>45</h2>
        <p>Teachers</p>
    </div>

    <div class="stat-box">
        <h2>98%</h2>
        <p>Performance Rate</p>
    </div>
</section>

<!-- ================= NEWS SECTION ================= -->
<section class="news">
    <h2>Latest Announcements</h2>
    <div class="news-container">
        <div class="news-card">
            <h4>Admissions Open</h4>
            <p>Applications for the 2026 academic year are now open.</p>
        </div>

        <div class="news-card">
            <h4>Annual Sports Day</h4>
            <p>Join us for our annual sports competition next month.</p>
        </div>

        <div class="news-card">
            <h4>Parent Meeting</h4>
            <p>Parents meeting scheduled for Friday at 10:00 AM.</p>
        </div>
    </div>
</section>

<!-- ================= LOGIN SECTION ================= -->
<section class="login-section">
    <h2>Portal Access</h2>
    <div class="login-buttons">
        <a href="admin-login.html" class="btn">Admin Login</a>
        <a href="teacher-login.html" class="btn">Teacher Login</a>
        <a href="student-login.html" class="btn">Student Login</a>
    </div>
</section>

<!-- ================= FOOTER ================= -->
<footer>
    <p>© 2026 Smart School Administration System | All Rights Reserved</p>
    <p>Email: info@smartschool.com | Phone: +254 700 000 000</p>
</footer>

<script src="script.js"></script>

</body>
</html>