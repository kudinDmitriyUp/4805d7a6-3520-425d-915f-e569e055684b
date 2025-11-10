"use client"

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleMinimal from '@/components/navbar/NavbarStyleMinimal';
import HeroBillboardGallery from '@/components/sections/hero/HeroBillboardGallery';
import TextAbout from '@/components/sections/about/TextAbout';
import FeatureCardOne from '@/components/sections/feature/FeatureCardOne';
import PricingCardThree from '@/components/sections/pricing/PricingCardThree';
import TestimonialCardTwo from '@/components/sections/testimonial/TestimonialCardTwo';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import { Award, Crown, Hotel, Quote, Sparkles, Star } from 'lucide-react';

export default function Home() {
  return (
    <ThemeProvider
      defaultButtonVariant="icon-arrow"
      defaultTextAnimation="entrance-slide"
      borderRadius="pill"
      contentWidth="small"
      sizing="large"
      background="dotGrid"
      cardStyle="glass-flat"
      primaryButtonStyle="flat"
      secondaryButtonStyle="solid"
      showBlurBottom={true}
    >
      <div id="nav" data-section="nav">
        <NavbarStyleMinimal
          brandName="Golden Palace Hotel"
          button={{
            text: "Book Now",
            href: "contact"
          }}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroBillboardGallery
          title="Experience Luxury Redefined"
          description="Discover unparalleled comfort and elegance in the heart of the city at Golden Palace Hotel"
          tag="5-Star Excellence"
          tagIcon={Crown}
          buttons={[
            {
              text: "Book Your Stay",
              href: "contact"
            },
            {
              text: "Explore Amenities",
              href: "feature"
            }
          ]}
          mediaItems={[
            {
              imageSrc: "https://pixabay.com/get/gd6a8849177ed631b11faff528bed3f12630e6b5a2a2457fa458f8d7521c6c237dc63ac8b4d6212d15081a603c6ab6e00af2ffff3a09829f746ad76e5f91e1a34_1280.jpg",
              imageAlt: "Luxury hotel lobby with elegant interior"
            },
            {
              imageSrc: "https://pixabay.com/get/gd368b9b6cbae456a79f79937b77182c36040ae1b84546dc62ce4c902cb44275bc5005add6ec191e998a997608b370876a9543b02f94417f25237af9749b1ee71_1280.jpg",
              imageAlt: "Luxurious hotel room with premium bedding"
            },
            {
              imageSrc: "https://pixabay.com/get/g397800f90027d98eef37537ff61d663c41e45ab2ac5d5a1ffd23d3884e96a7fd48cc49d489272b6545877a31bde646e48ca8254d88235e59e5eac904f93ed580_1280.jpg",
              imageAlt: "Resort swimming pool with stunning amenities"
            },
            {
              imageSrc: "https://pixabay.com/get/g57a04ba446b0a82ea37b458d390f4e87bb9ddee50159e2ae915e645f752d8f1fd5e2c402106a30ebcfd691ad4eb49a921674ef83a23ffcff0550a19cd9a437a2_1280.jpg",
              imageAlt: "Elegant hotel restaurant dining area"
            },
            {
              imageSrc: "https://pixabay.com/get/gedb03844cfa5f49b153553f9ba03fc06750c11fc9daf51325d693f03e1e736bd8b60b2accfad3afb7a6a0baa0d379c9aac9e7be3d26733481cecfff234bd9b9c_1280.jpg",
              imageAlt: "Luxury spa and wellness treatment center"
            }
          ]}
        />
      </div>

      <div id="about" data-section="about">
        <TextAbout
          title="Where timeless elegance meets modern luxury, creating unforgettable experiences for discerning travelers seeking the finest in hospitality and comfort"
          buttons={[
            {
              text: "Our Heritage",
              href: "about"
            },
            {
              text: "View Gallery",
              href: "feature"
            }
          ]}
        />
      </div>

      <div id="feature" data-section="feature">
        <FeatureCardOne
          title="Premium Hotel Services"
          description="Indulge in our world-class amenities and personalized services designed to exceed your expectations"
          tag="Amenities"
          tagIcon={Sparkles}
          gridVariant="uniform-all-items-equal"
          animationType="slide-up"
          textboxLayout="default"
          features={[
            {
              title: "24/7 Concierge Service",
              description: "Our dedicated concierge team is available around the clock to assist with reservations, recommendations, and special requests",
              imageSrc: "https://pixabay.com/get/gad2bec558eec35ef641b9fe092fd24dd8de64467153c63d4b605d930fa4bcbf692c2892fcc72c8632fa6c11e47030437cf0017115f7b6d71dd4ad7a40a38fcb1_1280.jpg",
              imageAlt: "Professional hotel concierge service"
            },
            {
              title: "Gourmet Room Service",
              description: "Savor exquisite cuisine from our award-winning restaurant delivered directly to your room at any hour",
              imageSrc: "https://pixabay.com/get/g966e499704a42fa2affbe63489a1854b3b6d12f5ec14269b5cda511fe67b455adb55884d8db8dab5b9eefc4af586ef33b0b962dbc6224b1755f1e1467bdf1f41_1280.jpg",
              imageAlt: "Luxury hotel room service dining experience"
            },
            {
              title: "World-Class Spa",
              description: "Rejuvenate your body and mind at our full-service spa featuring premium treatments and wellness therapies",
              imageSrc: "https://pixabay.com/get/g6c710556a803fcf753cf83393d37c610419e1a32f964b02bb5553ee2e4a5b3e67cb7e859f7a77e3a538a00a6275de8870ea1855050cc25af001480bb3ab71e5a_1280.jpg",
              imageAlt: "Luxury hotel spa and wellness center"
            }
          ]}
        />
      </div>

      <div id="pricing" data-section="pricing">
        <PricingCardThree
          title="Choose Your Perfect Stay"
          description="Select from our carefully curated room packages designed to provide exceptional comfort and value"
          tag="Room Packages"
          tagIcon={Hotel}
          animationType="slide-up"
          textboxLayout="default"
          plans={[
            {
              id: "deluxe",
              price: "$299/night",
              name: "Deluxe Room",
              features: [
                "King-size bed with premium linens",
                "City or garden view",
                "Complimentary Wi-Fi",
                "24/7 room service",
                "Access to fitness center"
              ],
              buttons: [
                {
                  text: "Book Now",
                  href: "contact"
                },
                {
                  text: "View Details",
                  href: "feature"
                }
              ]
            },
            {
              id: "executive",
              badge: "Most Popular",
              badgeIcon: Star,
              price: "$499/night",
              name: "Executive Suite",
              features: [
                "Spacious suite with separate living area",
                "Premium city view",
                "Executive lounge access",
                "Complimentary breakfast",
                "Priority check-in/out",
                "Welcome amenities"
              ],
              buttons: [
                {
                  text: "Book Now",
                  href: "contact"
                },
                {
                  text: "View Details",
                  href: "feature"
                }
              ]
            },
            {
              id: "presidential",
              price: "$899/night",
              name: "Presidential Suite",
              features: [
                "Luxurious penthouse suite",
                "Panoramic city views",
                "Private butler service",
                "Exclusive dining experiences",
                "Spa and wellness access",
                "Airport limousine service"
              ],
              buttons: [
                {
                  text: "Book Now",
                  href: "contact"
                },
                {
                  text: "View Details",
                  href: "feature"
                }
              ]
            }
          ]}
        />
      </div>

      <div id="testimonial" data-section="testimonial">
        <TestimonialCardTwo
          title="What Our Guests Say"
          description="Hear from travelers who have experienced the exceptional hospitality at Golden Palace Hotel"
          tag="Guest Reviews"
          tagIcon={Quote}
          animationType="slide-up"
          textboxLayout="default"
          testimonials={[
            {
              id: "1",
              name: "Sarah Johnson",
              role: "Business Executive",
              testimonial: "The attention to detail and personalized service at Golden Palace Hotel exceeded all my expectations. Every aspect of my stay was perfectly orchestrated.",
              imageSrc: "https://pixabay.com/get/gfa9b1fefa42469e872ac680f031d0951aea3e8a840b7100e39469692ee1b999f212ab7e63d9180a9b41a338e2ede19a44ace9e5e594c97abaae1523c2530abb6_1280.jpg",
              imageAlt: "Portrait of Sarah Johnson"
            },
            {
              id: "2",
              name: "Michael Chen",
              role: "Travel Blogger",
              testimonial: "From the elegant rooms to the world-class amenities, Golden Palace Hotel sets the standard for luxury hospitality. An unforgettable experience.",
              imageSrc: "https://pixabay.com/get/gfbf12d6c076a8448b1f5764f4bcf1173e0cab00805b9572a6b64bc4382d0213a58300fee3083d7276bcb65980049f83ef20bb4581acf48baaf4af205546b5778_1280.jpg",
              imageAlt: "Portrait of Michael Chen"
            },
            {
              id: "3",
              name: "Emily Rodriguez",
              role: "Event Coordinator",
              testimonial: "The concierge team went above and beyond to ensure our corporate event was flawless. Their professionalism and expertise are truly remarkable.",
              imageSrc: "https://pixabay.com/get/g5fa1ecedc449a42754c0cee407bf5cccab8d88313c45cff2bc0964dfdf12a80abe9b035ded1466ae94a0c2deb69ed6c837ae9d9f1793b6f0ee977fb38bb3ba79_1280.jpg",
              imageAlt: "Portrait of Emily Rodriguez"
            },
            {
              id: "4",
              name: "David Williams",
              role: "Leisure Traveler",
              testimonial: "Golden Palace Hotel transformed our anniversary celebration into a magical experience. The spa services and dining were absolutely exceptional.",
              imageSrc: "https://pixabay.com/get/g36afc3cfa0f62e7eb1c83976c9d327de7882a543ab44b12d4cb223de822d3e0b67f2379ffbe281303c0cf5ed69f041f9e918019887818246258a3779a8d68f5e_1280.jpg",
              imageAlt: "Portrait of David Williams"
            }
          ]}
        />
      </div>

      <div id="socialProof" data-section="socialProof">
        <SocialProofOne
          title="Trusted by Leading Organizations"
          description="Golden Palace Hotel is the preferred choice for Fortune 500 companies and luxury travel partners worldwide"
          tag="Partners"
          tagIcon={Award}
          textboxLayout="default"
          logos={[
            "/placeholders/placeholder1.webp",
            "/placeholders/placeholder1.webp",
            "/placeholders/placeholder1.webp",
            "/placeholders/placeholder1.webp",
            "/placeholders/placeholder1.webp",
            "/placeholders/placeholder1.webp",
            "/placeholders/placeholder1.webp"
          ]}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactSplitForm
          title="Reserve Your Luxury Experience"
          description="Contact our reservations team to book your stay or inquire about our premium services and amenities"
          inputs={[
            {
              name: "name",
              type: "text",
              placeholder: "Full Name",
              required: true
            },
            {
              name: "email",
              type: "email",
              placeholder: "Email Address",
              required: true
            },
            {
              name: "phone",
              type: "tel",
              placeholder: "Phone Number",
              required: false
            },
            {
              name: "dates",
              type: "text",
              placeholder: "Preferred Dates",
              required: false
            }
          ]}
          textarea={{
            name: "message",
            placeholder: "Special requests or questions...",
            rows: 4,
            required: false
          }}
          buttonText="Submit Reservation"
          imageSrc="https://pixabay.com/get/g79f7b54f596fcba3cc6d29582792164329a3a72be63cf405074a1c73bfbb4ad81636b5f05e1429a0b939b98c6a96edac8fff6917b2c15ab97aace18b347f5387_1280.jpg"
          imageAlt="Elegant hotel reception desk"
          mediaPosition="right"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterLogoEmphasis
          logoText="Golden Palace Hotel"
          columns={[
            {
              items: [
                {
                  label: "About Us",
                  href: "about"
                },
                {
                  label: "Our Heritage",
                  href: "about"
                },
                {
                  label: "Careers",
                  href: "contact"
                }
              ]
            },
            {
              items: [
                {
                  label: "Rooms & Suites",
                  href: "pricing"
                },
                {
                  label: "Amenities",
                  href: "feature"
                },
                {
                  label: "Dining",
                  href: "feature"
                },
                {
                  label: "Spa & Wellness",
                  href: "feature"
                }
              ]
            },
            {
              items: [
                {
                  label: "Book Now",
                  href: "contact"
                },
                {
                  label: "Special Offers",
                  href: "pricing"
                },
                {
                  label: "Group Bookings",
                  href: "contact"
                }
              ]
            },
            {
              items: [
                {
                  label: "Contact Us",
                  href: "contact"
                },
                {
                  label: "Location",
                  href: "contact"
                },
                {
                  label: "Concierge",
                  href: "contact"
                }
              ]
            }
          ]}
        />
      </div>
    </ThemeProvider>
  );
}