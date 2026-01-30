import React from 'react';
import '../styles/LegalPages.css';

const TermsOfService = () => {
  return (
    <div className="legal-page-wrapper">
      <div className="legal-page-container">
        <div className="legal-header">
          <h1>Terms of Service</h1>
          <p>Last updated: {new Date().toLocaleDateString()}</p>
        </div>

        <div className="legal-content">
          <section className="legal-section">
            <h2>1. Acceptance of Terms</h2>
            <p>
              By accessing and using FitXcel ("we," "us," "our," or "the Service"), you accept and agree to be bound 
              by and comply with these Terms of Service and our Privacy Policy. If you do not agree to abide by the 
              above, please do not use this service.
            </p>
          </section>

          <section className="legal-section">
            <h2>2. Use License</h2>
            <p>
              Permission is granted to temporarily download one copy of the materials (information or software) on 
              FitXcel for personal, non-commercial transitory viewing only. This is the grant of a license, not a 
              transfer of title, and under this license you may not:
            </p>
            <ul>
              <li>Modify or copying the materials</li>
              <li>Using the materials for any commercial purpose or for any public display</li>
              <li>Attempting to decompile or reverse engineer any software contained on FitXcel</li>
              <li>Removing any copyright or other proprietary notations from the materials</li>
              <li>Transferring the materials to another person or "mirroring" the materials on any other server</li>
              <li>Violating any applicable laws or regulations related to the access to FitXcel</li>
              <li>Accessing or searching FitXcel through the use of any engine, software, tool, agent or device other than software/agents provided by us or other publicly available third party web browsers</li>
            </ul>
          </section>

          <section className="legal-section">
            <h2>3. Disclaimer</h2>
            <p>
              The materials on FitXcel are provided on an 'as is' basis. FitXcel makes no warranties, expressed or 
              implied, and hereby disclaims and negates all other warranties including, without limitation, implied 
              warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of 
              intellectual property or other violation of rights.
            </p>
          </section>

          <section className="legal-section">
            <h2>4. Limitations</h2>
            <p>
              In no event shall FitXcel or its suppliers be liable for any damages (including, without limitation, 
              damages for loss of data or profit, or due to business interruption) arising out of the use or 
              inability to use the materials on FitXcel, even if we or an authorized representative has been notified 
              orally or in writing of the possibility of such damage.
            </p>
          </section>

          <section className="legal-section">
            <h2>5. Accuracy of Materials</h2>
            <p>
              The materials appearing on FitXcel could include technical, typographical, or photographic errors. 
              FitXcel does not warrant that any of the materials on its website are accurate, complete, or current. 
              FitXcel may make changes to the materials contained on its website at any time without notice.
            </p>
          </section>

          <section className="legal-section">
            <h2>6. Links</h2>
            <p>
              FitXcel has not reviewed all of the sites linked to its website and is not responsible for the 
              contents of any such linked site. The inclusion of any link does not imply endorsement by FitXcel of 
              the site. Use of any such linked website is at the user's own risk.
            </p>
          </section>

          <section className="legal-section">
            <h2>7. Modifications</h2>
            <p>
              FitXcel may revise these terms of service for its website at any time without notice. By using this 
              website, you are agreeing to be bound by the then current version of these terms of service.
            </p>
          </section>

          <section className="legal-section">
            <h2>8. Governing Law</h2>
            <p>
              These terms and conditions are governed by and construed in accordance with the laws of [Your Jurisdiction] 
              and you irrevocably submit to the exclusive jurisdiction of the courts located in [Your Location].
            </p>
          </section>

          <section className="legal-section">
            <h2>9. User Conduct</h2>
            <p>You agree not to:</p>
            <ul>
              <li>Harass or cause distress or inconvenience to any person</li>
              <li>Obscene or abusive material</li>
              <li>Disrupt the normal flow of dialogue within the FitXcel website</li>
              <li>Attempt to gain unauthorized access to our computer systems</li>
              <li>Transmit obscene or offensive material</li>
              <li>Disrupt the normal flow of dialogue within FitXcel website</li>
            </ul>
          </section>

          <section className="legal-section">
            <h2>10. Health and Safety Disclaimer</h2>
            <p>
              The content provided on FitXcel is for informational and educational purposes only and should not be 
              construed as medical advice. Before starting any exercise program, please consult with your healthcare 
              provider. FitXcel is not responsible for injuries or health issues that may arise from using the 
              exercises or fitness information provided.
            </p>
          </section>

          <section className="legal-section">
            <h2>11. Contact Us</h2>
            <p>
              If you have any questions about these Terms of Service, please contact us at:
            </p>
            <div className="contact-info">
              <p><strong>FitXcel Legal Team</strong></p>
              <p>Email: legal@fitxcel.com</p>
              <p>Address: 123 Fitness Street, Health City, HC 12345</p>
            </div>
          </section>
        </div>

        <div className="legal-footer">
          <p>© 2024 FitXcel. All rights reserved.</p>
        </div>
      </div>
    </div>
  );
};

export default TermsOfService;
