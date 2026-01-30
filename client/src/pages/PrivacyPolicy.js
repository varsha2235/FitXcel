import React from 'react';
import '../styles/LegalPages.css';

const PrivacyPolicy = () => {
  return (
    <div className="legal-page-wrapper">
      <div className="legal-page-container">
        <div className="legal-header">
          <h1>Privacy Policy</h1>
          <p>Last updated: {new Date().toLocaleDateString()}</p>
        </div>

        <div className="legal-content">
          <section className="legal-section">
            <h2>1. Introduction</h2>
            <p>
              Welcome to FitXcel ("we," "us," "our," or "Company"). We are committed to protecting your privacy. 
              This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit 
              our website and use our fitness application.
            </p>
          </section>

          <section className="legal-section">
            <h2>2. Information We Collect</h2>
            <p>We may collect information about you in a variety of ways. The information we may collect on the Site includes:</p>
            
            <h3>Personal Data</h3>
            <ul>
              <li>Name</li>
              <li>Email address</li>
              <li>Phone number</li>
              <li>Password</li>
              <li>Age and date of birth</li>
              <li>Fitness level and health information</li>
              <li>Workout history and preferences</li>
            </ul>

            <h3>Automatic Data Collection</h3>
            <ul>
              <li>Log data (IP address, browser type, pages visited)</li>
              <li>Cookie information</li>
              <li>Device information</li>
              <li>Usage analytics</li>
            </ul>
          </section>

          <section className="legal-section">
            <h2>3. Use of Your Information</h2>
            <p>Having accurate information about you permits us to provide you with a smooth, efficient, and customized experience. Specifically, we may use information collected about you via the Site to:</p>
            <ul>
              <li>Create and manage your account</li>
              <li>Deliver personalized workout recommendations</li>
              <li>Process transactions and send related information</li>
              <li>Email regarding account updates or service changes</li>
              <li>Fulfill and manage purchases, orders, payments, and other transactions related to the Site</li>
              <li>Generate a personal profile about you</li>
              <li>Increase the efficiency and operation of the Site</li>
              <li>Monitor and analyze usage and trends to improve your experience with the Site</li>
              <li>Develop new products, services, features, and functionality</li>
            </ul>
          </section>

          <section className="legal-section">
            <h2>4. Disclosure of Your Information</h2>
            <p>We may share your information in the following situations:</p>
            <ul>
              <li><strong>By Law or to Protect Rights:</strong> If we believe the release of information is necessary to comply with the law.</li>
              <li><strong>Service Providers:</strong> We may share your information with third parties that perform services for us.</li>
              <li><strong>Business Transfers:</strong> Your information may be transferred as part of a merger, acquisition, or bankruptcy.</li>
              <li><strong>Your Consent:</strong> We may disclose your information with your explicit consent.</li>
            </ul>
          </section>

          <section className="legal-section">
            <h2>5. Security of Your Information</h2>
            <p>
              We use administrative, technical, and physical security measures to protect your personal information. 
              However, no method of transmission over the Internet or method of electronic storage is 100% secure. 
              While we strive to use commercially acceptable means to protect your personal information, we cannot 
              guarantee its absolute security.
            </p>
          </section>

          <section className="legal-section">
            <h2>6. Contact Us</h2>
            <p>
              If you have questions or comments about this Privacy Policy, please contact us at:
            </p>
            <div className="contact-info">
              <p><strong>FitXcel Privacy Team</strong></p>
              <p>Email: privacy@fitxcel.com</p>
              <p>Address: 123 Fitness Street, Health City, HC 12345</p>
            </div>
          </section>

          <section className="legal-section">
            <h2>7. Policy Changes</h2>
            <p>
              We may update this Privacy Policy from time to time in order to reflect, for example, changes to our 
              practices or for other operational, legal, or regulatory reasons. We will notify you of any changes by 
              updating the "Last updated" date of this Privacy Policy.
            </p>
          </section>
        </div>

        <div className="legal-footer">
          <p>© 2024 FitXcel. All rights reserved.</p>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
