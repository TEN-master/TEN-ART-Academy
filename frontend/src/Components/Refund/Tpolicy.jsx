import React from 'react'

const Tpolicy = () => {
  return (
    <section className="flex flex-col sm:flex-row sm:gap-5 md:gap-5 text-txt900 px-4 md:px-20 pt-15 pb-4">
      {/* Left Heading Block */}
      <div className="sm:w-[240px] md:w-[280px] lg:w-[400px] flex-none pb-4 sm:pb-0">
        <div className="v-h-h700 font-bold pb-4 text-2xl md:text-4xl">
          Transfer policy
        </div>
      </div>

      {/* Right Content Block */}
      <div className="flex flex-col gap-6">
        <p className="font-normal text-xm md:text-xl">
          Generally, same-term course transfers are permitted at no additional cost so long as:
        </p>

        <ul className="list-disc list-inside font-normal text-xm md:text-xl space-y-2">
          <li>The request was made before the end of Week-1</li>
          <li>The course being transferred into is not sold out.</li>
        </ul>

        <p className="font-normal text-xm md:text-xl">
          Concerning course transfers between terms (i.e. transfers from one term into another), this may be allowed under certain circumstances and at CGMA’s sole discretion.&nbsp;
        </p>

        <p className="font-normal text-xm md:text-xl">
          However, an administrative fee equivalent to 10% or more of the course cost (before any discounted price, if applicable) will be applied in such cases.&nbsp;
        </p>

        <p className="font-normal text-xm md:text-xl">
          That said, please note that before a student is confirmed as enrolled in the next term, the transfer fee must be paid first.&nbsp;
        </p>

        <p className="font-normal text-xm md:text-xl">
          <strong>All transfers must be requested within Week-1 of the course you’re transferring out of.</strong> Additionally, all transfer requests must be submitted during the same fiscal year the course(s) were purchased; otherwise, increased transfer fees will apply.
        </p>
      </div>
    </section>
  )
}

export default Tpolicy
