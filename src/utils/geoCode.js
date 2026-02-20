const request = require("request");

const geoCode = (address, callback) => {
  const url =
    "https://api.positionstack.com/v1/forward?access_key=7511f293db18deeb0daa9e1b76244c61&query=" +
    encodeURIComponent(address) +
    "&limit=1";

  request({ url, json: true }, (error, { body }) => {
    if (error) {
      callback("Unable to connect to Location Services!", undefined);
    } else if (body.data.length == 0) {
      callback("Unable to find location. Try another search.", undefined);
    } else {
      callback(undefined, {
        latitude: body.data[0].latitude,
        longitude: body.data[0].longitude,
        location: body.data[0].locality,
      });
    }
  });
  
};

module.exports = geoCode;
