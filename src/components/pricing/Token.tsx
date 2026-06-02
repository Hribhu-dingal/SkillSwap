import React from "react";
import { Button } from "../ui/button";
import Image from "next/image";

const transactions = [
  {
    id: "TXN-90210",
    initials: "AM",
    user: "Alex Miller",
    skill: "UI Design Workshop (2h)",
    amount: "- 2.0",
    negative: true,
    status: "Completed",
  },
  {
    id: "TXN-88432",
    initials: "SK",
    user: "Sarah Kim",
    skill: "Intro to Python (1.5h)",
    amount: "+ 1.5",
    status: "Completed",
  },
  {
    id: "TXN-77611",
    image: "/user/avatar3.jpg",
    user: "System Bonus",
    skill: "Onboarding Reward",
    amount: "+ 2.0",
    status: "Claimed",
  },
  {
    id: "TXN-66129",
    initials: "JR",
    user: "John Rosales",
    skill: "Italian Cooking (1h)",
    amount: "+ 1.0",
    status: "Pending",
  },
];

const Token = () => {
  return (
    <section className="w-full bg-[#F5F6FD] py-24">
      <div className="w-full mx-auto bg-cyan-300">
        <div
          className="
          bg-[#EEF0FA]         
          p-10
        "
        >
          {/* Top */}
          <div
            className="
            flex items-start justify-between
            mb-12
          "
          >
            <div>
              <h2
                className="
                text-4xl
                font-bold
                text-[#18346E]
                mb-4
              "
              >
                Token Activity
              </h2>

              <p
                className="
                text-[#5067A5]
                text-xl
              "
              >
                A transparent log of your recent skill exchanges.
              </p>
            </div>

            {/* Balance */}
            <div
              className="
              px-8 py-5
              rounded-2xl
              bg-white
              flex items-center gap-4
              shadow-sm
            "
            >
              <span
                className="
                text-[#5067A5]
                text-xl
                font-semibold
              "
              >
                Current Balance:
              </span>

              <span
                className="
                text-[#4F46E5]
                text-4xl
                font-bold
              "
              >
                4.5 Tokens
              </span>
            </div>
          </div>

          {/* Table */}
          <div
            className="
            overflow-hidden
            rounded-[24px]
            border border-[#E2E8F5]
            bg-white
          "
          >
            {/* Header */}
            <div
              className="
              flex items-center
              bg-[#E8ECFF]
              px-8 py-7
              border-b border-[#E2E8F5]
            "
            >
              <div className="w-[20%]">
                <p
                  className="
                  text-sm
                  tracking-[3px]
                  uppercase
                  font-semibold
                  text-[#5067A5]
                "
                >
                  Transaction ID
                </p>
              </div>

              <div className="w-[24%]">
                <p
                  className="
                  text-sm
                  tracking-[3px]
                  uppercase
                  font-semibold
                  text-[#5067A5]
                "
                >
                  Action / User
                </p>
              </div>

              <div className="w-[28%]">
                <p
                  className="
                  text-sm
                  tracking-[3px]
                  uppercase
                  font-semibold
                  text-[#5067A5]
                "
                >
                  Skill / Duration
                </p>
              </div>

              <div className="w-[14%]">
                <p
                  className="
                  text-sm
                  tracking-[3px]
                  uppercase
                  font-semibold
                  text-[#5067A5]
                "
                >
                  Amount
                </p>
              </div>

              <div className="w-[14%]">
                <p
                  className="
                  text-sm
                  tracking-[3px]
                  uppercase
                  font-semibold
                  text-[#5067A5]
                "
                >
                  Status
                </p>
              </div>
            </div>

            {/* Rows */}
            <div className="flex flex-col">
              {transactions.map((item, index) => (
                <div
                  key={item.id}
                  className={`
                    flex items-center
                    px-8 py-7
                    transition-all duration-300
                    hover:bg-[#F8FAFF]

                    ${
                      index !== transactions.length - 1
                        ? "border-b border-[#EDF1FA]"
                        : ""
                    }
                  `}
                >
                  {/* ID */}
                  <div className="w-[20%]">
                    <p
                      className="
                      text-[#5067A5]
                      text-xl
                    "
                    >
                      {item.id}
                    </p>
                  </div>

                  {/* User */}
                  <div
                    className="
                    w-[24%]
                    flex items-center gap-4
                  "
                  >
                    {item.image ? (
                      <Image
                        src={item.image}
                        alt={item.user}
                        width={48}
                        height={48}
                        className="
                          rounded-full
                          object-cover
                        "
                      />
                    ) : (
                      <div
                        className="
                        h-12 w-12
                        rounded-full
                        bg-[#DDE4FB]
                        flex items-center justify-center
                        text-[#5067A5]
                        font-bold
                      "
                      >
                        {item.initials}
                      </div>
                    )}

                    <span
                      className="
                      text-[#18346E]
                      text-xl
                      font-semibold
                    "
                    >
                      {item.user}
                    </span>
                  </div>

                  {/* Skill */}
                  <div className="w-[28%]">
                    <p
                      className="
                      text-[#5067A5]
                      text-xl
                    "
                    >
                      {item.skill}
                    </p>
                  </div>

                  {/* Amount */}
                  <div className="w-[14%]">
                    <p
                      className={`
                      text-2xl
                      font-bold

                      ${item.negative ? "text-[#B14A5A]" : "text-[#4F46E5]"}
                    `}
                    >
                      {item.amount}
                    </p>
                  </div>

                  {/* Status */}
                  <div className="w-[14%]">
                    <div
                      className="
                      inline-flex
                      items-center justify-center
                      px-5 py-2
                      rounded-full
                      bg-[#DDE4FB]
                      text-[#5B667E]
                      text-sm
                      font-semibold
                      uppercase
                    "
                    >
                      {item.status}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom */}
          <div
            className="
            flex justify-center
            mt-12
          "
          >
            <Button
              variant="ghost"
              className="
                text-[#4F46E5]
                text-2xl
                font-semibold
                hover:bg-transparent
                hover:text-[#4338CA]
              "
            >
              Download Full History (PDF)
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Token;
