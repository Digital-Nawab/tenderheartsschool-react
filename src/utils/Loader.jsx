import React from "react";

function Loader() {
  return (
    <>
      <div id="my-loader">
        <img loading="lazy" width={60} src="/logo/tube-spinner.svg" />
      </div>
    </>
  );
}
                              
export default Loader;