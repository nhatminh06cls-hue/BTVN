"use client";
import React from "react";

export default function PortfolioPage() {
  return (
    // Cái nền xám bên ngoài cùng để làm nổi bật cái điện thoại
    <main className="min-h-screen bg-gray-200 py-10 flex justify-center">
      
      {/* Cái hộp giả lập điện thoại Mobile (375px) */}
      <div className="w-[375px] bg-white min-h-screen shadow-2xl relative">
        
        {/* Phần 1: Navigation */}
        <nav className="h-[80px] px-[30px] flex justify-between items-center bg-white">
          
          {/* Bên trái: Logo */}
          <div className="font-bold text-xl text-black">Logo</div>

          {/* Bên phải: Nút Menu giả lập (4 ô vuông) */}
          <button className="w-8 h-8 flex flex-wrap gap-1">
            <span className="w-3 h-3 bg-black"></span>
            <span className="w-3 h-3 bg-black"></span>
            <span className="w-3 h-3 bg-black"></span>
            <span className="w-3 h-3 bg-black"></span>
          </button>

        </nav>
        {/* Phần 2: Header (Hero Section) */}
        <header className="flex flex-col items-center text-center pt-[50px] pb-[60px] px-[30px] gap-8">
            
          {/* Cụm chữ số 1: Subtitle */}
          <p className="w-[315px] text-[20px] font-semibold leading-[30px] text-[#2D2D2D]">
            Branding | Image making
          </p>

          {/* Cụm chữ số 2: Tên Portfolio to đùng */}
          <h1 className="w-[315px] text-[48px] font-semibold leading-none text-[#2D2D2D]">
            My Awesome Portfolio
          </h1>

          {/* Cụm chữ số 3: Đoạn mô tả */}
          <p className="w-[315px] text-[17px] font-normal leading-[27px] text-[#2D2D2D]">
            This is a template Figma file, turned into code using Anima. Learn more at AnimaApp.com
          </p>

          {/* Cụm số 4: Hình ảnh thật (Kích thước chốt cứng 315x269.82) */}
          <img src="/hero.svg" alt="Hình tròn trang trí" className="w-[315px] h-[269.82px] mt-4" />

        </header>
       {/* Phần 3: Logos Section (Thương hiệu đối tác) - BẢN CHỐT HẠ */}
        <section className="w-full flex justify-center py-10">
            
            {/* Khung gom nhóm (Tổng rộng 242.12px) */}
            <div className="flex flex-col items-center w-[242.12px] border-y-2 border-black/20 py-[60px] gap-[60px]">
                
                {/* Hàng 1: Google và Behance (221.97 x 24px) */}
                <div className="flex justify-between items-center w-[221.97px] h-[24px]">
                    <img src="/Google.svg" alt="Google" className="h-[34px] w-[103.29px]" />
                    <img src="/Behance.svg" alt="Behance" className="h-[34px] w-[53.69px]" />
                </div>

                {/* Hàng 2: Dribbble và Apple (242.12 x 46.83px) */}
                <div className="flex justify-between items-center w-[242.12px] h-[46.83px]">
                    <img src="/Dribbble.svg" alt="Dribbble" className="h-[34px] w-[139.01px]" />
                    <img src="/Apple.svg" alt="Apple" className="h-[34px] w-[38.11px]" />
                </div>

                {/* Hàng 3: awwwards (213.87 x 34px) */}
                <div className="flex justify-center items-center w-[213.87px] h-[34px]">
                    <img src="/Awwwards.svg" alt="Awwwards" className="w-[213.87px] h-[34px]" />
                </div>

            </div>

        </section>
        {/* Phần 4: Skills Section (Kỹ năng) - Bản sạch sẽ, chuẩn Hug */}
        <section className="w-full bg-white pt-[150px] pb-[150px] px-[62px] flex flex-col items-center gap-[40px]">
            
            {/* Thẻ Skill 1: Product design */}
            {/* Đã bỏ h-[328px], để nó tự động giãn chiều cao */}
            <div className="flex flex-col items-center text-center w-[249.9px] gap-[56px]">
                
                {/* Đã xóa hộp xám, chỉ để lại thẻ <img> */}
                {/* Tớ ép chiều cao ảnh là 120px, cậu đổi tên file src="/..." cho khớp với tên cậu lưu nhé */}
                <img src="/icon-product.svg" alt="Product design" className="h-[120px] w-auto object-contain" />
                
                <div className="flex flex-col gap-4">
                    <h2 className="text-[24px] font-bold text-[#2D2D2D]">Product design</h2>
                    <p className="text-[17px] leading-[27px] text-[#2D2D2D]">
                        This is a template Figma file, turned into code using Anima. Learn more at AnimaApp.com
                    </p>
                </div>
            </div>

            {/* Thẻ Skill 2: Art direction */}
            <div className="flex flex-col items-center text-center w-[249.9px] gap-[56px]">
                
                <img src="/icon-art.svg" alt="Art direction" className="h-[120px] w-auto object-contain" />
                
                <div className="flex flex-col gap-4">
                    <h2 className="text-[24px] font-bold text-[#2D2D2D]">Art direction</h2>
                    <p className="text-[17px] leading-[27px] text-[#2D2D2D]">
                        This is a template Figma file, turned into code using Anima. Learn more at AnimaApp.com
                    </p>
                </div>
            </div>

            {/* Thẻ Skill 3: Visual design */}
            <div className="flex flex-col items-center text-center w-[249.9px] gap-[56px]">
                
                <img src="/icon-visual.svg" alt="Visual design" className="h-[120px] w-auto object-contain" />
                
                <div className="flex flex-col gap-4">
                    <h2 className="text-[24px] font-bold text-[#2D2D2D]">Visual design</h2>
                    <p className="text-[17px] leading-[27px] text-[#2D2D2D]">
                        This is a template Figma file, turned into code using Anima. Learn more at AnimaApp.com
                    </p>
                </div>
            </div>

        </section>
        {/* Phần 5: Latest Work Section (Các dự án mới nhất) */}
        <section className="w-full bg-white py-[40px] px-[30px] flex flex-col gap-[60px]">
            
            {/* Card 1: Free Bird */}
            <div className="flex flex-col w-[315px] gap-[24px]">
                <img src="/work-1.svg" alt="Free Bird project" className="w-[315px] h-[315px] object-cover" />
                <div className="flex flex-col gap-[10px]">
                    <h3 className="text-[20px] font-semibold leading-[30px] text-[#2D2D2D]">Free Bird</h3>
                    <p className="text-[17px] font-normal leading-[27px] text-[#2D2D2D]">Lynyrd Skynyrd</p>
                </div>
            </div>

            {/* Card 2 */}
            <div className="flex flex-col w-[315px] gap-[24px]">
                <img src="/work-2.svg" alt="Project 2" className="w-[315px] h-[315px] object-cover" />
                <div className="flex flex-col gap-[10px]">
                    <h3 className="text-[20px] font-semibold leading-[30px] text-[#2D2D2D]">Purple Haze</h3>
                    <p className="text-[17px] font-normal leading-[27px] text-[#2D2D2D]">Jimi Hendrix</p>
                </div>
            </div>

            {/* Card 3 */}
            <div className="flex flex-col w-[315px] gap-[24px]">
                <img src="/work-3.svg" alt="Project 3" className="w-[315px] h-[315px] object-cover" />
                <div className="flex flex-col gap-[10px]">
                    <h3 className="text-[20px] font-semibold leading-[30px] text-[#2D2D2D]">You Really Got Me</h3>
                    <p className="text-[17px] font-normal leading-[27px] text-[#2D2D2D]">The Kinks</p>
                </div>
            </div>

            {/* Card 4 */}
            <div className="flex flex-col w-[315px] gap-[24px]">
                <img src="/work-4.svg" alt="Project 4" className="w-[315px] h-[315px] object-cover" />
                <div className="flex flex-col gap-[10px]">
                    <h3 className="text-[20px] font-semibold leading-[30px] text-[#2D2D2D]">American Girl</h3>
                    <p className="text-[17px] font-normal leading-[27px] text-[#2D2D2D]">Tom Petty</p>
                </div>
            </div>

            {/* Card 5 */}
            <div className="flex flex-col w-[315px] gap-[24px]">
                <img src="/work-5.svg" alt="Project 5" className="w-[315px] h-[315px] object-cover" />
                <div className="flex flex-col gap-[10px]">
                    <h3 className="text-[20px] font-semibold leading-[30px] text-[#2D2D2D]">Whole Lotta Love</h3>
                    <p className="text-[17px] font-normal leading-[27px] text-[#2D2D2D]">Led Zeppelin</p>
                </div>
            </div>

            {/* Card 6 */}
            <div className="flex flex-col w-[315px] gap-[24px]">
                <img src="/work-6.svg" alt="Project 6" className="w-[315px] h-[315px] object-cover" />
                <div className="flex flex-col gap-[10px]">
                    <h3 className="text-[20px] font-semibold leading-[30px] text-[#2D2D2D]">Under Pressure</h3>
                    <p className="text-[17px] font-normal leading-[27px] text-[#2D2D2D]">Queen</p>
                </div>
            </div>

        </section>
        {/* Phần 6: Clients Section (Khách hàng nói gì về tôi) */}
        <section className="w-full bg-white pt-[60px] pb-[90px] px-[30px] flex flex-col items-center">
            
            {/* Tiêu đề Section: Nằm TRONG thẻ section, áp dụng text-32px, SemiBold, Line-height 42px */}
            <h2 className="text-[32px] font-semibold leading-[42px] text-[#2D2D2D] mb-[40px] text-center">
                Clients
            </h2>

            {/* Nhóm chứa 3 Client Cards: Xếp dọc, gap 40px */}
            <div className="flex flex-col gap-[40px] w-[315px]">

                {/* Card 1 */}
                <div className="flex justify-center items-center w-[315px] h-[344px] bg-[#FFFCF5] border-[1.5px] border-[#FFD285]">
                    <div className="flex flex-col justify-between w-[263px] h-[284px]">
                        <div className="w-[263px] h-[120px]">
                            <p className="text-[20px] font-semibold leading-[30px] text-[#2D2D2D]">
                                This is a template Figma file, turned into code using Anima. Learn more at AnimaApp.com
                            </p>
                        </div>
                        <div className="flex items-center gap-[20px]">
                            <img src="/avt-1.svg" alt="Client 1" className="w-[48px] h-[48px] rounded-full object-cover shrink-0" />
                            <div className="flex flex-col gap-[4px]">
                                <div className="text-[#2D2D2D] text-lg tracking-[2px]">★★★★★</div>
                                <p className="text-[17px] font-semibold text-[#2D2D2D]">Gemma Nolen,</p>
                                <p className="text-[17px] text-[#2D2D2D]">Google</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Card 2 */}
                <div className="flex justify-center items-center w-[315px] h-[344px] bg-[#FFFCF5] border-[1.5px] border-[#FFD285]">
                    <div className="flex flex-col justify-between w-[263px] h-[284px]">
                        <div className="w-[263px] h-[120px]">
                            <p className="text-[20px] font-semibold leading-[30px] text-[#2D2D2D]">
                                This is a template Figma file, turned into code using Anima. Learn more at AnimaApp.com
                            </p>
                        </div>
                        <div className="flex items-center gap-[20px]">
                            <img src="/avt-2.svg" alt="Client 2" className="w-[48px] h-[48px] rounded-full object-cover shrink-0" />
                            <div className="flex flex-col gap-[4px]">
                                <div className="text-[#2D2D2D] text-lg tracking-[2px]">★★★★★</div>
                                <p className="text-[17px] font-semibold text-[#2D2D2D]">Gemma Nolen,</p>
                                <p className="text-[17px] text-[#2D2D2D]">Google</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Card 3 */}
                <div className="flex justify-center items-center w-[315px] h-[344px] bg-[#FFFCF5] border-[1.5px] border-[#FFD285]">
                    <div className="flex flex-col justify-between w-[263px] h-[284px]">
                        <div className="w-[263px] h-[120px]">
                            <p className="text-[20px] font-semibold leading-[30px] text-[#2D2D2D]">
                                This is a template Figma file, turned into code using Anima. Learn more at AnimaApp.com
                            </p>
                        </div>
                        <div className="flex items-center gap-[20px]">
                            <img src="/avt-3.svg" alt="Client 3" className="w-[48px] h-[48px] rounded-full object-cover shrink-0" />
                            <div className="flex flex-col gap-[4px]">
                                <div className="text-[#2D2D2D] text-lg tracking-[2px]">★★★★★</div>
                                <p className="text-[17px] font-semibold text-[#2D2D2D]">Gemma Nolen,</p>
                                <p className="text-[17px] text-[#2D2D2D]">Google</p>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </section>
        {/* Phần 7: Footer (Liên hệ & Form) - ĐÃ THÊM GẠCH NGANG CHỐT SỔ */}
        <footer className="w-full bg-white py-[35px] px-[30px] flex justify-center">
            
            <div className="flex flex-col w-[315px] gap-[150px]">
                
                {/* 1. Khối Contact info */}
                <div className="flex flex-col w-[315px]">
                    
                    {/* 👇 ĐÂY RỒI: Thanh gạch ngang mỏng manh tinh tế 👇 */}
                    <div className="w-full h-[1px] bg-[#2D2D2D] opacity-20 mb-[40px]"></div>

                    {/* Nhóm nội dung bên dưới gạch */}
                    <div className="flex flex-col gap-[60px]">
                        
                        {/* Nhóm Tiêu đề & Mô tả */}
                        <div className="flex flex-col gap-[24px]">
                            <h2 className="text-[32px] font-semibold leading-[42px] text-[#2D2D2D]">
                                Let’s work together
                            </h2>
                            <p className="text-[17px] font-normal leading-[27px] text-[#2D2D2D]">
                                This is a template Figma file, turned into code using Anima. Learn more at AnimaApp.com This is a template Figma file, turned into code using Anima. Learn more at AnimaApp.com
                            </p>
                        </div>

                        {/* Nhóm 5 Icons mạng xã hội */}
                        <div className="flex items-center gap-[20px]">
                            <a href="https://discord.com" target="_blank" rel="noopener noreferrer" className="transition-opacity hover:opacity-70">
                                <img src="/icon-discord.svg" alt="Discord" className="w-[36px] h-[36px] object-contain shrink-0" />
                            </a>
                            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="transition-opacity hover:opacity-70">
                                <img src="/icon-facebook.svg" alt="Facebook" className="w-[36px] h-[36px] object-contain shrink-0" />
                            </a>
                            <a href="https://dribbble.com" target="_blank" rel="noopener noreferrer" className="transition-opacity hover:opacity-70">
                                <img src="/icon-dribbble.svg" alt="Dribbble" className="w-[36px] h-[36px] object-contain shrink-0" />
                            </a>
                            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="transition-opacity hover:opacity-70">
                                <img src="/icon-instagram.svg" alt="Instagram" className="w-[36px] h-[36px] object-contain shrink-0" />
                            </a>
                            <a href="https://behance.net" target="_blank" rel="noopener noreferrer" className="transition-opacity hover:opacity-70">
                                <img src="/icon-behance.svg" alt="Behance" className="w-[36px] h-[36px] object-contain shrink-0" />
                            </a>
                        </div>

                    </div>
                </div>

                {/* 2. Khối Form (Text fields) */}
                <div className="flex flex-col w-[315px] gap-[40px]">
                    <input type="text" placeholder="Name" className="w-[315px] bg-[#F3F3F3] p-[20px] text-[17px] text-[#2D2D2D] outline-none" />
                    <input type="email" placeholder="Email" className="w-[315px] bg-[#F3F3F3] p-[20px] text-[17px] text-[#2D2D2D] outline-none" />
                    <textarea placeholder="Type your message here" className="w-[315px] h-[150px] bg-[#F3F3F3] p-[20px] text-[17px] text-[#2D2D2D] outline-none resize-none"></textarea>
                    
                    <button className="bg-[#2D2D2D] text-white py-[20px] px-[40px] text-[20px] font-semibold w-[200px] text-left hover:bg-black transition-colors">
                        Submit
                    </button>
                </div>

            </div>
        </footer>
        
      </div>
      
    </main>
  );
}