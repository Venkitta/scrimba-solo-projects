import Image from "../assets/image.png"

export default function Info() {
    return (
        <>
            <img src={Image}  className="w-[317px] h-[317px] object-cover rounded-t-3xl"/>
            <div className="bg-[#1A1B21] w-[317px] h-[140px] text-white flex flex-col items-center pt-4">
                <p className=" text-[25px] font-bold">Laura Smith</p>
                <p className=" text-[12.8px] text-[#F3BF99] font-normal">Frontend Developer</p>
                <p className=" text-[10.24px] font-normal">laurasmith.website</p>
                <div className="flex items-center justify-center gap-2 mt-2">
                    <div className="w-[115px] h-[34px] rounded-xl bg-[#FFFFFF] text-black font-medium flex items-center justify-center">
                        <svg className="bg-black" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 27 27" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-mail-icon lucide-mail"><path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"/><rect x="2" y="4" width="20" height="16" rx="2"/></svg>
                          Email</div>
                    <div className="w-[115px] h-[34px] rounded-xl bg-[#5093E2] text-white font-medium flex items-center justify-center">
                        <svg className="border border-white pl-[1px] mr-[2px]" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 27 27" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-linkedin-icon lucide-linkedin"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
                          LinkedIn</div>
                </div>
            </div>
        </>
    )
}