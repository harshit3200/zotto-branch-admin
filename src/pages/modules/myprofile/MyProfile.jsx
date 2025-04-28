import PagePath from "../../../components/PagePath";

const MyProfile = () => {
  return (
    <div className="w-full flex flex-col gap-6">
      <PagePath title="My Profile" arrowhiddenClass="hidden" />
      <div className="w-full px-4 py-8 flex flex-col-reverse md:flex-row items-center gap-8 bg-[#FFFFFF]">
        {/* Input Fields Section */}
        <div className="w-full md:w-3/4 grid gap-6">
          {["Name", "Contact no.", "Email Id.", "Branch Name", "Address"].map(
            (labelText, index) => (
              <div
                key={index}
                className="flex flex-col text-start sm:flex-row sm:items-center gap-2 sm:gap-x-6"
              >
                <label
                  htmlFor={`input-${index}`}
                  className="text-base  sm:text-lg md:text-xl font-semibold text-black sm:w-[35%]"
                >
                  {labelText}
                </label>
                <input
                  id={`input-${index}`}
                  className="w-full sm:w-[50%] p-2 rounded-lg bg-[#C9D7E13B] placeholder:text-[#262626] text-base font-normal"
                  type="text"
                  placeholder="Wade Warren"
                />
              </div>
            )
          )}
        </div>

        {/* Image Section */}
        <div className="shrink-0">
          <img
            src="https://s3-alpha-sig.figma.com/img/0503/45ad/68b7512cbe8681709608cdc535490f1b?Expires=1745798400&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=smtdPaLZs5epvjPaeNEWCNXogzFCxQK9rWqm9vK~wxIYkD0q5Vluys~~NQFwJaR5FDN68tQx4u3ulB6-V7gdOZmTbjnvUJksNQ9-vaSNYxj3-Yor~j3~AlzyKBRoG6HFzqWVynXblQen-zUv5jBLXhCGZLHqOtNaBj~ufnrtfpVJEtcQ98TtT6sqm5aNyQfKBSSviwzcpF~KHsi1IAKdcq8CgGf98ersSpgCo9V5ys9-ReHOWky8Cm64YfuHRa74nm7uxj7U58Em0eJUGyEHHokgw5W2U12Xntbom-brdIR1Rz0lddOPDeM19gStvDlAMe~Abgxc6ZHaHshyfElY7w__"
            alt="Admin"
            className="w-36 h-36 md:w-40 md:h-40 rounded-full border-4 border-[#FF6584] object-cover"
          />
        </div>
      </div>

      {/* <div className="w-full px-4 py-8 flex flex-col-reverse md:flex-row items-center justify-around gap-8 bg-[#FFFFFF]">
       
        <div className="w-full md:w-3/4 grid gap-6">
          {["Name", "Contact no.", "Email Id.", "Branch Name", "Address"].map(
            (labelText, index) => (
              <div
                key={index}
                className="flex flex-col text-start sm:flex-row sm:items-center gap-2"
              >
                <label
                  htmlFor={`input-${index}`}
                  className="text-base sm:text-lg md:text-xl font-semibold text-black sm:w-[25%]"
                >
                  {labelText}
                </label>
                <input
                  id={`input-${index}`}
                  className="w-full sm:w-[70%] p-2 rounded-lg bg-[#C9D7E13B] placeholder:text-[#262626] text-base font-normal"
                  type="text"
                  placeholder="Wade Warren"
                />
              </div>
            )
          )}
        </div>

        <div className="shrink-0">
          <img
            src="https://s3-alpha-sig.figma.com/img/0503/45ad/68b7512cbe8681709608cdc535490f1b?Expires=1745798400&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=smtdPaLZs5epvjPaeNEWCNXogzFCxQK9rWqm9vK~wxIYkD0q5Vluys~~NQFwJaR5FDN68tQx4u3ulB6-V7gdOZmTbjnvUJksNQ9-vaSNYxj3-Yor~j3~AlzyKBRoG6HFzqWVynXblQen-zUv5jBLXhCGZLHqOtNaBj~ufnrtfpVJEtcQ98TtT6sqm5aNyQfKBSSviwzcpF~KHsi1IAKdcq8CgGf98ersSpgCo9V5ys9-ReHOWky8Cm64YfuHRa74nm7uxj7U58Em0eJUGyEHHokgw5W2U12Xntbom-brdIR1Rz0lddOPDeM19gStvDlAMe~Abgxc6ZHaHshyfElY7w__"
            alt="Admin"
            className="w-36 h-36 md:w-40 md:h-40 rounded-full border-4 border-[#FF6584] object-cover"
          />
        </div>
      </div> */}
    </div>
  );
};

export default MyProfile;
