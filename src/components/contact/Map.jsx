import React from "react";

function Map() {
  return (
    <div className="grid lg:grid-cols-4 gap-5">
      <div className="flex flex-col shadow-xl">
        <div className="bg-[#213153] p-1">
          <h1 className="text-2xl font-['lora'] text-white text-center">
            THS International
          </h1>
        </div>
        <div className="overflow-hidden p-2">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3556.4929350000116!2d80.98542537588803!3d26.951285058431033!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399959df690952e1%3A0xe3c66fc428f62020!2sTender%20Hearts%20School!5e0!3m2!1sen!2sin!4v1727070321191!5m2!1sen!2sin"
            width={"100%"}
            height={300}
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
      <div className="flex flex-col shadow-xl">
        <div className="bg-[#213153] p-1">
          <h1 className="text-2xl font-['lora'] text-white text-center">
            Jankipuram Branch
          </h1>
        </div>
        <div className="overflow-hidden p-2">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3557.7065871938685!2d80.94525837588702!3d26.91280556008564!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3999576955555555%3A0x679367dd1256695a!2sTender%20Hearts%20School%2CJankipuram%20Branch%2C%20Lucknow!5e0!3m2!1sen!2sin!4v1727070701854!5m2!1sen!2sin"
            width={"100%"}
            height={300}
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
      <div className="flex flex-col shadow-xl">
        <div className="bg-[#213153] p-1">
          <h1 className="text-2xl font-['lora'] text-white text-center">
            Mahanagar (Junior) Branch
          </h1>
        </div>
        <div className="overflow-hidden p-2">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3558.8891711511005!2d80.95306537588607!3d26.87526206169809!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399bfd645b124009%3A0xbb6abb0771757ee5!2sTender%20Hearts%20School!5e0!3m2!1sen!2sin!4v1727070596441!5m2!1sen!2sin"
            width={"100%"}
            height={300}
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
      <div className="flex flex-col shadow-xl">
        <div className="bg-[#213153] p-1">
          <h1 className="text-2xl font-['lora'] text-white text-center">
            Mahanagar (Senior) Branch
          </h1>
        </div>
        <div className="overflow-hidden p-2">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3558.935176091588!2d80.96143107588598!3d26.873800561761016!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399bfd67eb7ebf05%3A0xbafeded52f34561a!2sTender%20Hearts%20School%20Mahanagar%20(Senior)%2C%20Lucknow!5e0!3m2!1sen!2sin!4v1727070651632!5m2!1sen!2sin"
            width={"100%"}
            height={300}
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </div>
  );
}

export default Map;
