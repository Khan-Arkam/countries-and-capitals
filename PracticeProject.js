var circle = document.querySelector("#circle");

// Fetch the JSON file
fetch("Countries.json")
  .then((res) => res.json())
  .then((data) => {
    const framesContainer = document.querySelector("#frames");

    // Convert object to array and sort alphabetically by country name
    const countriesArray = Object.values(data).sort((a, b) =>
      a.name.localeCompare(b.name)
    );

    // Create frames dynamically
    countriesArray.forEach((country) => {
      const frame = document.createElement("div");
      frame.classList.add("frame");

      // Set data-flag attribute from code
      frame.setAttribute(
        "data-flag",
        `https://flagcdn.com/w320/${country.code.toLowerCase()}.png`
      );

      // Country name (first span)
      const nameSpan = document.createElement("span");
      nameSpan.textContent = country.name;

      // Capital name (second span) with border class
      const capitalSpan = document.createElement("span");
      capitalSpan.textContent = country.capital || "N/A";
      capitalSpan.classList.add("textBorder");

      // Append to frame
      frame.appendChild(nameSpan);
      frame.appendChild(capitalSpan);

      // Append frame to container
      framesContainer.appendChild(frame);
    });

    // Re-select frames after dynamically creating them
    const frames = document.querySelectorAll(".frame");

    const lerp = (x, y, a) => x * (1 - a) + y * a;

    frames.forEach((frame) => {
      const countrySpan = frame.children[0];
      const capitalSpan = frame.children[1];

     frame.addEventListener("mousemove", function (dets) {
  var dims = frame.getBoundingClientRect();
  var xstart = dims.x;
  var xend = dims.x + dims.width;
  var zeroone = gsap.utils.mapRange(xstart, xend, 0, 1, dets.clientX);

  var flagUrl = frame.getAttribute("data-flag");
  circle.style.backgroundImage = `url(${flagUrl})`;

  gsap.to(circle, { 
    scaleX: 12,            // Stretch horizontally
    scaleY: 6,            // Stretch vertically
    borderRadius: 0, // Rectangle corners
    transformOrigin: "center center",
    ease: "power2.inOut",
    duration: 0.1
  });

  gsap.to(countrySpan, {
    top: "-50%",
    duration: 0.6,
    ease: "power2.out",
  });
  gsap.to(capitalSpan, { 
    top: "25%", 
    duration: 0.6, 
    ease: "power2.out" 
  });

  gsap.to(frame.children, { 
    x: lerp(-50, 50, zeroone), 
    duration: 0.3 
  });
});

      frame.addEventListener("mouseleave", function () {
  gsap.to(circle, { 
    scaleX: 1,
    scaleY: 1,
    borderRadius: "50%", // Back to circle
    ease: "power2.inOut",
    duration: 0.3
  });

  gsap.to(countrySpan, {
    top: "50%",
    duration: 0.6,
    ease: "power2.inOut",
  });
  gsap.to(capitalSpan, {
    top: "100%",
    duration: 0.6,
    ease: "power2.inOut",
  });

  gsap.to(frame.children, { x: 0, duration: 0.3 });
});
    });

    // Move circle with mouse
    window.addEventListener("mousemove", function (dets) {
      gsap.to(circle, {
        x: dets.clientX,
        y: dets.clientY,
        duration: 0.2,
        ease: "expo.out",
      });
    });
  })
  .catch((err) => console.error(err));
