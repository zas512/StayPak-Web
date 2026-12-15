const verificationItems = [
  {
    title: 'CNIC Verification',
    description:
      "Hosts and guests can verify their identity using Pakistan's Computerized National Identity Card. This builds trust and accountability in our community.",
  },
  {
    title: 'Phone & Email Verification',
    description:
      'All accounts must verify their phone number and email address before booking or hosting.',
  },
  {
    title: 'Profile Completeness',
    description:
      'Complete profiles with photos and verified details help everyone make informed decisions.',
  },
  {
    title: 'Host Guarantee',
    description:
      "Verified hosts are eligible for StayPak's Host Guarantee program for property protection.",
  },
];
const paymentItems = [
  {
    title: 'Encrypted Transactions',
    description:
      'All payments use bank-grade encryption through regulated Pakistani payment gateways.',
    icon: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z',
  },
  {
    title: 'No Direct Transfers',
    description:
      'Payments are held securely and only released after check-in. Never pay outside the platform.',
    icon: 'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z',
  },
  {
    title: 'Refund Protection',
    description:
      "Clear cancellation policies with automated refunds based on host's policy and timing.",
    icon: 'M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15',
  },
];
const safetyItems = [
  {
    title: 'Meet in Public First',
    description:
      'For key exchanges or meetups, choose well-lit public places. Many Pakistani cities have police stations or mall security that can serve as safe meeting points.',
  },
  {
    title: 'Verify the Listing',
    description:
      'Check that the listing photos match the actual property. Look for verified badges and read recent reviews from other guests.',
  },
  {
    title: 'Keep Valuables Secure',
    description:
      "Use the property's safe or lockbox for passports, jewelry, and electronics. Don't leave valuables in plain sight.",
  },
  {
    title: 'Know Emergency Exits',
    description:
      'Familiarize yourself with emergency exits, fire extinguishers, and evacuation routes when you check in.',
  },
  {
    title: 'Share Your Plans',
    description:
      'Use the Share Trip feature to send your itinerary and host details to a trusted friend or family member.',
  },
  {
    title: 'Trust Your Instincts',
    description:
      'If something feels off, contact StayPak support immediately. You can cancel and request a refund if you feel unsafe.',
  },
];
const communityStandards = [
  'Treat everyone with respect — no discrimination based on race, religion, gender, disability, or other protected characteristics',
  'Be honest and accurate in your profile, listings, and communications',
  'Respect the property and follow house rules set by hosts',
  'No parties, events, or unauthorized guests without host permission',
  'Keep communication on the StayPak platform for safety and dispute resolution',
  'Follow all local Pakistani laws and regulations',
  'Report safety concerns or violations promptly',
  'Respect quiet hours and neighbors in residential areas',
];
const resources = [
  {
    title: 'Tourist Police Pakistan',
    description: 'Emergency assistance for tourists: 1414 or visit touristpolice.punjab.gov.pk',
    url: 'https://touristpolice.punjab.gov.pk',
  },
  {
    title: 'Cyber Crime Wing FIA',
    description: 'Report online fraud or cybercrime: 1991 or nr3c.gov.pk',
    url: 'https://nr3c.gov.pk',
  },
  {
    title: 'Consumer Protection Council',
    description: 'File complaints about services: cp.gov.pk',
    url: 'https://cp.gov.pk',
  },
  {
    title: 'Pakistan Tourism Development Corp',
    description: 'Official tourism information: ptdc.gov.pk',
    url: 'https://ptdc.gov.pk',
  },
];

export default function Page() {
  return (
    <div>
      <div>
        <div>
          <div></div>
          <h1>Your safety is our priority</h1>
          <p>
            We&apos;re committed to creating a trusted community where everyone feels safe and
            welcome.
          </p>
        </div>

        <div>
          <section>
            <h2>
              <span></span>
              Identity Verification
            </h2>
            <div>
              {verificationItems.map((item) => (
                <section key={item.title}>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </section>
              ))}
            </div>
          </section>

          <section>
            <h2>
              <span></span>
              Secure Payments
            </h2>
            <div>
              {paymentItems.map((item) => (
                <section key={item.title}>
                  <div></div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </section>
              ))}
            </div>
          </section>

          <section>
            <h2>
              <span></span>
              Staying Safe During Your Trip
            </h2>
            <div>
              {safetyItems.map((item) => (
                <section key={item.title}>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </section>
              ))}
            </div>
          </section>

          <section>
            <h2>
              <span></span>
              24/7 Emergency Support
            </h2>
            <section>
              <div>
                <div>
                  <h3>In case of emergency</h3>
                  <ul>
                    <li>
                      <span>
                        Call <strong>1122</strong> (Rescue 1122) for immediate emergency assistance
                        in Pakistan
                      </span>
                    </li>
                    <li>
                      <span>
                        Contact StayPak Safety Line: <strong>+92 300 111 2222</strong> (24/7)
                      </span>
                    </li>
                    <li>
                      <span>Use the emergency button in your active trip details</span>
                    </li>
                  </ul>
                </div>
                <div>
                  <h3>Safety features in the app</h3>
                  <ul>
                    <li>
                      <span>Share trip details with trusted contacts</span>
                    </li>
                    <li>
                      <span>In-app messaging keeps communication on-platform</span>
                    </li>
                    <li>
                      <span>Report safety concerns directly from any listing or message</span>
                    </li>
                  </ul>
                </div>
              </div>
            </section>
          </section>

          <section>
            <h2>
              <span></span>
              Community Standards
            </h2>
            <section>
              <p>All members of the StayPak community agree to follow these standards:</p>
              <div>
                {communityStandards.map((standard) => (
                  <div key={standard}>
                    <span>{standard}</span>
                  </div>
                ))}
              </div>
            </section>
          </section>

          <section>
            <h2>
              <span></span>
              Helpful Resources
            </h2>
            <div>
              {resources.map((resource) => (
                <a
                  key={resource.title}
                  href={resource.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <h3>{resource.title}</h3>
                  <p>{resource.description}</p>
                </a>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
