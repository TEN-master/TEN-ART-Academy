import { Check } from "lucide-react";

export default function AboutSection() {
  return (
    <section className="bg-[#3b4a56] text-white py-16 px-6 border-t border-gray-500/80">
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        
        {/* Left Content */}
        <div>
          <h2 className="text-4xl font-base mb-6 mt-6 leading-snug">
            LEARN VFX ONLINE <br /> FROM THE BEST IN <br /> THE BUSINESS
          </h2>
          <p className="text-lg text-gray-200 mb-6">
            Leverage expert-led training and industry upskilling to ensure
            a successful, fulfilling career in VFX.
          </p>

          <div className="bg-gray-700/60 p-8 rounded-xl space-y-3 mb-6">
            {[
              "Expert training from industry professionals",
              "Collaborative virtual classroom",
              "Personalized expert feedback and live Q&A",
              "Learn at any level, anywhere",
              "Subtitles in English, Spanish, and Portuguese",
              "Lifetime access",
            ].map((item, i) => (
              <p key={i} className="flex items-start space-x-2">
                <Check className="w-5 h-5 text-blue-400 mt-1" />
                <span>{item}</span>
              </p>
            ))}
          </div>

          <button className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-full font-semibold">
            VIEW COURSES
          </button>
        </div>

        {/* Right Image */}
        <div>
          <img
            src="https://static.sites.cgmasteracademy.com/imgproxy/Nm6p6HBypLjW8DGs4kCDEp_E75jUFY1VE56vcocfPp0/resize:fit:0:552/gravity:sm/quality:85/aHR0cHM6Ly9jZ21hLWxhbmRpbmctc2l0ZXMtc3RhZ2luZy5zMy51cy13ZXN0LTEuYW1hem9uYXdzLmNvbS9jZ21hLWxhbmRpbmctc2l0ZXMtc3RhZ2luZy9zaXRlcy82Mzc0ZjhjMzllNDNhNjA1MzI4N2VlYmYvYXNzZXRzLzY0MDBiYjA3YzUxZGE4MDAwYjExYjU3Ni9pbWcuanBn.webp?size=900w"
            alt="VFX Example"
            className="rounded-2xl shadow-lg"
          />
        </div>
      </div>

      {/* 🔹 Scrolling Logos */}
      <div className="mt-16 overflow-hidden border-t border-gray-500/40 pt-6">
        <div className="flex space-x-16 animate-scroll ">
          {[
            "https://static.sites.cgmasteracademy.com/imgproxy/h7O2PhFXj25KA8iisiJcaXWOVpt2lp0g8OshVPH4Wh4/resize:fit:0:64/gravity:sm/quality:85/aHR0cHM6Ly9jZ21hLWxhbmRpbmctc2l0ZXMtc3RhZ2luZy5zMy51cy13ZXN0LTEuYW1hem9uYXdzLmNvbS9jZ21hLWxhbmRpbmctc2l0ZXMtc3RhZ2luZy9zaXRlcy82Mzc0ZjhjMzllNDNhNjA1MzI4N2VlYmYvYXNzZXRzLzYzZmUxMWYxYzUxZGE4MDAwYjExYjUyOS9sb2dvLTkucG5n.png",
            "https://static.sites.cgmasteracademy.com/imgproxy/z12VJ2cL7pZtw9RFMb6FgGNdg1nSGitQ5xcH8RE8_DE/resize:fit:0:64/gravity:sm/quality:85/aHR0cHM6Ly9jZ21hLWxhbmRpbmctc2l0ZXMtc3RhZ2luZy5zMy51cy13ZXN0LTEuYW1hem9uYXdzLmNvbS9jZ21hLWxhbmRpbmctc2l0ZXMtc3RhZ2luZy9zaXRlcy82Mzc0ZjhjMzllNDNhNjA1MzI4N2VlYmYvYXNzZXRzLzY0MzgzNzg0ZDE3NWIxMDAwYTFmZjVlYi9BbWF6b25fc3R1ZGlvc19sb2dvMi5wbmc.webp",
            "https://static.sites.cgmasteracademy.com/imgproxy/cMAk4VwLGQPn-4nBlVDKsnlN2_8aHQ4fyFDJOKV4JSY/resize:fit:0:64/gravity:sm/quality:85/aHR0cHM6Ly9jZ21hLWxhbmRpbmctc2l0ZXMtc3RhZ2luZy5zMy51cy13ZXN0LTEuYW1hem9uYXdzLmNvbS9jZ21hLWxhbmRpbmctc2l0ZXMtc3RhZ2luZy9zaXRlcy82Mzc0ZjhjMzllNDNhNjA1MzI4N2VlYmYvYXNzZXRzLzYzZmUxMWYwYzUxZGE4MDAwYjExYjUyNS9sb2dvLTUucG5n.webp",
            "https://static.sites.cgmasteracademy.com/imgproxy/n6-9-ty49VDKSRDUNVQYAUljld2cQ46RsW1ndoH4LGQ/resize:fit:0:64/gravity:sm/quality:85/aHR0cHM6Ly9jZ21hLWxhbmRpbmctc2l0ZXMtc3RhZ2luZy5zMy51cy13ZXN0LTEuYW1hem9uYXdzLmNvbS9jZ21hLWxhbmRpbmctc2l0ZXMtc3RhZ2luZy9zaXRlcy82Mzc0ZjhjMzllNDNhNjA1MzI4N2VlYmYvYXNzZXRzLzYzZmUxMWYwYzUxZGE4MDAwYjExYjUyNi9sb2dvLTYucG5n.webp",
            "https://static.sites.cgmasteracademy.com/imgproxy/NKYOzRAoOHGzHWOa-R9ZDPaCfiAqEUSvMSI09Y27cG0/resize:fit:0:64/gravity:sm/quality:85/aHR0cHM6Ly9jZ21hLWxhbmRpbmctc2l0ZXMtc3RhZ2luZy5zMy51cy13ZXN0LTEuYW1hem9uYXdzLmNvbS9jZ21hLWxhbmRpbmctc2l0ZXMtc3RhZ2luZy9zaXRlcy82Mzc0ZjhjMzllNDNhNjA1MzI4N2VlYmYvYXNzZXRzLzYzZmUxMWYxYzUxZGE4MDAwYjExYjUyOS9sb2dvLTkucG5n.webp",
            "https://static.sites.cgmasteracademy.com/imgproxy/h7O2PhFXj25KA8iisiJcaXWOVpt2lp0g8OshVPH4Wh4/resize:fit:0:64/gravity:sm/quality:85/aHR0cHM6Ly9jZ21hLWxhbmRpbmctc2l0ZXMtc3RhZ2luZy5zMy51cy13ZXN0LTEuYW1hem9uYXdzLmNvbS9jZ21hLWxhbmRpbmctc2l0ZXMtc3RhZ2luZy9zaXRlcy82Mzc0ZjhjMzllNDNhNjA1MzI4N2VlYmYvYXNzZXRzLzYzZmUxMWYxYzUxZGE4MDAwYjExYjUyOS9sb2dvLTkucG5n.png",
            "https://static.sites.cgmasteracademy.com/imgproxy/z12VJ2cL7pZtw9RFMb6FgGNdg1nSGitQ5xcH8RE8_DE/resize:fit:0:64/gravity:sm/quality:85/aHR0cHM6Ly9jZ21hLWxhbmRpbmctc2l0ZXMtc3RhZ2luZy5zMy51cy13ZXN0LTEuYW1hem9uYXdzLmNvbS9jZ21hLWxhbmRpbmctc2l0ZXMtc3RhZ2luZy9zaXRlcy82Mzc0ZjhjMzllNDNhNjA1MzI4N2VlYmYvYXNzZXRzLzY0MzgzNzg0ZDE3NWIxMDAwYTFmZjVlYi9BbWF6b25fc3R1ZGlvc19sb2dvMi5wbmc.webp",
            "https://static.sites.cgmasteracademy.com/imgproxy/cMAk4VwLGQPn-4nBlVDKsnlN2_8aHQ4fyFDJOKV4JSY/resize:fit:0:64/gravity:sm/quality:85/aHR0cHM6Ly9jZ21hLWxhbmRpbmctc2l0ZXMtc3RhZ2luZy5zMy51cy13ZXN0LTEuYW1hem9uYXdzLmNvbS9jZ21hLWxhbmRpbmctc2l0ZXMtc3RhZ2luZy9zaXRlcy82Mzc0ZjhjMzllNDNhNjA1MzI4N2VlYmYvYXNzZXRzLzYzZmUxMWYwYzUxZGE4MDAwYjExYjUyNS9sb2dvLTUucG5n.webp",
            "https://static.sites.cgmasteracademy.com/imgproxy/n6-9-ty49VDKSRDUNVQYAUljld2cQ46RsW1ndoH4LGQ/resize:fit:0:64/gravity:sm/quality:85/aHR0cHM6Ly9jZ21hLWxhbmRpbmctc2l0ZXMtc3RhZ2luZy5zMy51cy13ZXN0LTEuYW1hem9uYXdzLmNvbS9jZ21hLWxhbmRpbmctc2l0ZXMtc3RhZ2luZy9zaXRlcy82Mzc0ZjhjMzllNDNhNjA1MzI4N2VlYmYvYXNzZXRzLzYzZmUxMWYwYzUxZGE4MDAwYjExYjUyNi9sb2dvLTYucG5n.webp",
            "https://static.sites.cgmasteracademy.com/imgproxy/NKYOzRAoOHGzHWOa-R9ZDPaCfiAqEUSvMSI09Y27cG0/resize:fit:0:64/gravity:sm/quality:85/aHR0cHM6Ly9jZ21hLWxhbmRpbmctc2l0ZXMtc3RhZ2luZy5zMy51cy13ZXN0LTEuYW1hem9uYXdzLmNvbS9jZ21hLWxhbmRpbmctc2l0ZXMtc3RhZ2luZy9zaXRlcy82Mzc0ZjhjMzllNDNhNjA1MzI4N2VlYmYvYXNzZXRzLzYzZmUxMWYxYzUxZGE4MDAwYjExYjUyOS9sb2dvLTkucG5n.webp",

            
          ].map((logo, i) => (
            <img
              key={i}
              src={logo}
              alt="Company Logo"
              className="h-6 w-auto object-contain "
            />
          ))}
        </div>
      </div>
    </section>
  );
}
