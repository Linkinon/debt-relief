import Link from "next/link";

export default function Home() {
  return (
    <main className="bg-[#f2f2f2] min-h-screen font-sans text-[#111]">
      <div className="max-w-4xl mx-auto md:py-4 py-2 bg-white shadow-[0_8px_24px_rgba(0,0,0,0.08)]">

        {/* TOP DISCLAIMER */}
        <div className="text-[10px] text-red-700 text-center px-5 py-1 md:py-4">
          This page is a paid advertisement and informational tool for exploring debt relief programs.
          This is not a news article, government program, lender, or debt relief provider.
        </div>

        {/* HEADER */}
        <header className="text-center px-6 md:px-10 ">
          <h1 className="text-3xl md:text-[36px] md:leading-tight leading-8 font-bold md:my-6 my-4">
            Households Managing{" "}
            <span className="text-red-600">Unsecured Debt</span>
            <br />
            Are Re-Evaluating{" "}
            <span className="text-red-600">Relief Options</span>
          </h1>

          <p className="max-w-225 mx-auto text-sm text-gray-600 leading-relaxed">
            Rising interest rates, medical costs, personal loans, and everyday living
            expenses have left many U.S. households carrying multiple forms of unsecured debt.
            As balances grow and payments become harder to manage, some consumers are reviewing
            debt relief and consolidation programs designed to address unsecured obligations
            based on their overall financial profile.
          </p>
        </header>

        {/* HERO */}
        <section className="relative mx-5 md:mx-10 my-8">
          <img
            src="/hero.jpg"
            alt=""
            className="w-full block"
          />

          <div className=" inset-0 bg-black/35 flex flex-col items-center justify-center text-center text-white px-4">
            <h2 className="text-3xl md:text-[34px] font-bold ">
              DEBT RELIEF: YOUR PATH TO FREEDOM
            </h2>
            <p className="text-base text-black mb-10 md:mb-2">
              Start Your Journey to Financial Peace Today
            </p>
          </div>
        </section>

        {/* MAIN CTA */}
        <div className="px-6 md:px-10 pb-8">
          <a
            href="https://h0mlr.ttrk.io/click"
            className="block bg-red-600 hover:bg-red-700 text-sm transition text-white text-center py-4 font-semibold rounded-md">
            See Options →
          </a>
        </div>

        {/* SECTION 1 */}
        <section className="bg-[#f7f7f7] px-6 md:px-10 py-10 mt-2">
          <h3 className="text-center text-[22px] font-semibold mb-8">
            How This Debt Relief Review Tool Is Commonly Used
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h4 className="text-base font-semibold mb-2">
                Reviewing Multiple Unsecured Debt Types
              </h4>
              <p className="text-sm text-gray-600 leading-relaxed">
                Users often start with tools that help manage a mix of credit cards,
                medical bills, or personal loans and want to understand how different
                programs typically address unsecured debt.
              </p>
            </div>

            <div>
              <h4 className="text-base font-semibold mb-2">
                Understanding Medical & Collection Accounts
              </h4>
              <p className="text-sm text-gray-600 leading-relaxed">
                Medical bills and collection accounts are treated differently depending
                on the program. This tool helps users review how those debts may be evaluated.
              </p>
            </div>

            <div>
              <h4 className="text-base font-semibold mb-2">
                Comparing Relief vs. Consolidation Paths
              </h4>
              <p className="text-sm text-gray-600 leading-relaxed">
                Some users want to understand the difference between consolidation,
                structured repayment, or settlement-based programs before deciding
                what to explore further.
              </p>
            </div>
          </div>
        </section>

        {/* SECTION 2 */}
        <section className="bg-[#f7f7f7] px-6 md:px-10 py-10 mt-2">
          <h3 className="text-center text-[22px] font-semibold mb-6 md:text-left md:ml-[21%]">
            What Users Often Learn From the Tool
          </h3>

          <div className="max-w-225 mx-auto md:ml-40">
            <p className="text-sm text-gray-600 mb-4 ml-3">
              During a review, users commonly discover:
            </p>

            <ul className="text-left  max-w-150 mx-auto list-disc space-y-1 text-sm">
              <li>Which types of unsecured debts are generally eligible for review</li>
              <li>How programs differ in structure, timelines, and approach</li>
              <li>Whether their situation may warrant further exploration or not</li>
              <li>That debt relief programs are not appropriate for everyone</li>
            </ul>

            <div className="text-xs text-red-700 mt-3 ml-2">
              This tool does not determine eligibility or outcomes. Results vary by individual situation.
            </div>
          </div>
        </section>

        {/* WHY SECTION */}
        <section className="bg-[#f7f7f7] px-6 md:px-10 py-10 mt-2">
          <h3 className="text-center text-[22px] font-semibold mb-8">
            Why People Use This Debt Relief Comparison Tool
          </h3>

          <div className="max-w-225 mx-auto text-sm text-gray-600 leading-relaxed space-y-3">
            <p>
              <strong>1. Independent Review Tool (Not a Service Provider)</strong><br />
              This website functions as an informational and referral tool. It does not provide
              debt relief services or make financial decisions.
            </p>

            <p>
              <strong>2. No Promises, No Recommendations</strong><br />
              The tool does not suggest or recommend a specific program. It helps users understand
              how options are typically structured.
            </p>

            <p>
              <strong>3. No Obligation to Proceed</strong><br />
              Users can review information and decide whether to take next steps. There is no
              requirement to enroll or speak with a provider.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center mt-8">
            <div>
              <h4 className="text-sm font-semibold mb-1">
                Trusted by Everyday Americans
              </h4>
              <p className="text-xs text-gray-600">
                Consumers across the U.S. use comparison tools to better understand debt-related options.
              </p>
            </div>

            <div>
              <h4 className="text-sm font-semibold mb-1">
                Built for Clarity
              </h4>
              <p className="text-xs text-gray-600">
                The tool is designed to provide high-level visibility into how unsecured debt programs work.
              </p>
            </div>

            <div>
              <h4 className="text-sm font-semibold mb-1">
                Shared Because It’s Informative
              </h4>
              <p className="text-xs text-gray-600">
                Many users access review tools during financial transitions or when balances change.
              </p>
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="bg-[#f7f7f7] px-6 md:px-10 py-8 text-xs text-gray-600">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center md:text-left">
            <div>
              © 2025 Daily Smart Saving (owned and operated by Linkinon Inc.)<br />
              Linkinon Inc.<br />
              1007 N Orange St, 4th Floor, Suite 1382<br />
              Wilmington, DE 19801<br />
              United States<br />
              Email: adops@linkinon.com
            </div>

            <div className="md:text-center">
              <Link href="privacy" className="text-blue-600 hover:underline">
                Privacy Policy
              </Link>
            </div>

            <div className="md:text-center">
              <Link href="/terms" className="text-blue-600 hover:underline">
                Terms of Use
              </Link>
            </div>
          </div>
        </footer>

      </div>
    </main>
  );
}
