import Image from "next/image"; 

const testimonials = [
  {
    name: "Zeyn Yusuf Ali",
    role: "Head of Microfinance, Centenary Bank Limited",
    image: "https://res.cloudinary.com/dejkd5he6/image/upload/v1772447270/zayne_u8nuet.jpg",
    text: "I highly recommend Capitalist Johns. We engaged them to design a USD $1.3 million project focused on delivering scalable, climate-smart financing solutions for smallholder farmers and agro-dealers. Their work enabled us to structure an integrated model that promotes the affordability and adoption of Food Loss-Reduction Solutions (FL-RS) through climate-adaptive loans, as well as pay-as-you-go asset financing for cooperatives seeking mechanized FL-RS services. Their strategic expertise and clarity in project design were exceptional."
  },
  {
    name: "Bram Fudzulani",
    role: "Chief Commercial Officer, Angle Dimension",
    image: "https://res.cloudinary.com/dejkd5he6/image/upload/c_crop,w_200,h_200/v1764655699/bram_z4vwq0.png",
    text: "Angle Dimension strategically engaged Capitalist Johns in a consultancy, and their impact on our expansion has been profound. In 2022, the consultancy successfully delivered a robust market expansion strategy that was the foundation for securing a regulatory sandbox and establishing our initial operations in Rwanda. This engagement continued in 2024, where Capitalist Johns was instrumental in crafting a comprehensive business plan and costed financial model. This critical documentation directly enabled us to obtain our payment system operator license from the Reserve Bank of Malawi. Capitalist Johns' expert strategic guidance, delivered through their consultancy, has been a key factor in accelerating our trajectory and success within the fintech sector."
  },
  {
    name: "Joy Thakwalakwa",
    role: "Managing Director, Hashtag Technologies",
    image: "https://res.cloudinary.com/dejkd5he6/image/upload/v1764657116/avatarcr_g4esfa.png",
    text: "At Hashtag Technologies, we are reshaping workplace automation in Malawi. Capitalist Johns supported us at a critical stage by developing a bankable business plan and a realistic, investor-ready financial model. Their work helped us secure the capital investment we needed to scale and accelerate our operations, especially at a time when our digital products struggled to grow due to limited financing."
  },
];

export default function Testimonials() {
  return (
    <section className="px-4">
      <div className="max-w-7xl mx-auto text-center hero-container">
        <h2 className="section-heading-besley mb-12 pt-12">
          What Our Partners Say
        </h2>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-gray-50 p-6 rounded-2xl shadow-sm hover:shadow-md transition duration-300 my-2"
            >
              <p className="text-gray-700 mb-6 text-left">“{testimonial.text}”</p>
              <div className="flex items-center gap-3 text-left">
                {/* Changed Image to standard img tag */}
                <Image
                  src={testimonial.image}
                  alt={testimonial.name}
                  width={48}
                  height={48}
                  className="rounded-full object-cover"
                />
                <div>
                  <p className="font-medium text-gray-900">{testimonial.name}</p>
                  <p className="text-sm text-gray-500">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
