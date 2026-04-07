import React from "react";

const App = () => {
  return (
    <div className="v3-webinar-header-banner-container">
      <div className="v3-webinar-header-banner-inner">
        <div className="v3-webinar-header-banner-img">
          <div className="v3-webinar-header-banner-text full-row">
            <h1 className="v3-webinar-header-banner-tit">
              Events and Webinars
            </h1>
            <h2 className="v3-webinar-header-banner-desc">
              Join us on a series of online and offline events to make the most
              of our products and services. <br className="" />
              Register now to connect with our experts and start your technical
              learning journey.
            </h2>
          </div>
        </div>
        <div className="v3-webinar-header-banner-bg-img">
          <div
            className="webinar-level-banner-logo"
            id="webinar-animation-fake"
            style={{ transform: "scale(1) translate(-50%, -50%)" }}
          >
            <div
              className="webinar-level-banner-logo__icon is-enter"
              style={{
                background: `url("https://staticintl.cloudcachetci.com/cms/backend-cms/YA4h317_ANI4.png") `,
              }}
            ></div>
            <div className="webinar-curve">
              <img
                className="webinar-img-one"
                src="https://staticintl.cloudcachetci.com/cms/backend-cms/NCnx437_ANI1.png"
                alt=""
              />
              <img
                className="webinar-img-three"
                src="https://test-staticintl.cloudcachetci.com/cms/backend-cms/fSbs049_ANI3.png"
                alt=""
              />
            </div>
            <img
              className="webinar-img-two"
              src="https://staticintl.cloudcachetci.com/cms/backend-cms/3tJf675_ANI2.png"
              alt=""
            />
            <img
              className="webinar-img-bg"
              src="https://staticintl.cloudcachetci.com/cms/backend-cms/fmRb916_BG.png"
              alt=""
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
