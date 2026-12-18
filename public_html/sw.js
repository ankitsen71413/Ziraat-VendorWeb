/**
 * Copyright 2018 Google Inc. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *     http://www.apache.org/licenses/LICENSE-2.0
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

// If the loader is already loaded, just stop.
if (!self.define) {
  let registry = {};

  // Used for `eval` and `importScripts` where we can't get script URL by other means.
  // In both cases, it's safe to use a global var because those functions are synchronous.
  let nextDefineUri;

  const singleRequire = (uri, parentUri) => {
    uri = new URL(uri + ".js", parentUri).href;
    return registry[uri] || (
      
        new Promise(resolve => {
          if ("document" in self) {
            const script = document.createElement("script");
            script.src = uri;
            script.onload = resolve;
            document.head.appendChild(script);
          } else {
            nextDefineUri = uri;
            importScripts(uri);
            resolve();
          }
        })
      
      .then(() => {
        let promise = registry[uri];
        if (!promise) {
          throw new Error(`Module ${uri} didn’t register its module`);
        }
        return promise;
      })
    );
  };

  self.define = (depsNames, factory) => {
    const uri = nextDefineUri || ("document" in self ? document.currentScript.src : "") || location.href;
    if (registry[uri]) {
      // Module is already loading or loaded.
      return;
    }
    let exports = {};
    const require = depUri => singleRequire(depUri, uri);
    const specialDeps = {
      module: { uri },
      exports,
      require
    };
    registry[uri] = Promise.all(depsNames.map(
      depName => specialDeps[depName] || require(depName)
    )).then(deps => {
      factory(...deps);
      return exports;
    });
  };
}
define(['./workbox-7e5eb42b'], (function (workbox) { 'use strict';

  self.skipWaiting();
  workbox.clientsClaim();
  /**
   * The precacheAndRoute() method efficiently caches and responds to
   * requests for URLs in the manifest.
   * See https://goo.gl/S9QRab
   */
  workbox.precacheAndRoute([{
    "url": "index.html",
    "revision": "b6e7729ac896b9727d08c478f44b9edb"
  }, {
    "url": "assets/wrench-DOztheOP.js",
    "revision": null
  }, {
    "url": "assets/workbox-window.prod.es5-BBnX5xw4.js",
    "revision": null
  }, {
    "url": "assets/WishListPage-n3s-EGRI.js",
    "revision": null
  }, {
    "url": "assets/WeatherPage-BSUAw0Pi.js",
    "revision": null
  }, {
    "url": "assets/UserOrdersPage-DnHCrgjT.js",
    "revision": null
  }, {
    "url": "assets/useOrderHistoryQuery-z_TphNJH.js",
    "revision": null
  }, {
    "url": "assets/tree-pine-DH2i0YlT.js",
    "revision": null
  }, {
    "url": "assets/TalkWithExpert-DEvRmV7B.js",
    "revision": null
  }, {
    "url": "assets/sun-BsRJo9YT.js",
    "revision": null
  }, {
    "url": "assets/sprout-B2qyQ4ZT.js",
    "revision": null
  }, {
    "url": "assets/SprayPage-BAOcjXY2.js",
    "revision": null
  }, {
    "url": "assets/spray-can-D9vCggv0.js",
    "revision": null
  }, {
    "url": "assets/Sitemap-DrJoViA7.js",
    "revision": null
  }, {
    "url": "assets/SingleOrchardDetails-BlcKI8UU.js",
    "revision": null
  }, {
    "url": "assets/SingleBookedPlace-P6YJNGtL.js",
    "revision": null
  }, {
    "url": "assets/SecondarySearchBar-lLDSunci.js",
    "revision": null
  }, {
    "url": "assets/ReviewPopup-DAtjGko-.js",
    "revision": null
  }, {
    "url": "assets/QuantitySelector-CkMoCzsY.js",
    "revision": null
  }, {
    "url": "assets/purify.es-CC4Brkr_.js",
    "revision": null
  }, {
    "url": "assets/PlacesPage-DIGpyiMf.js",
    "revision": null
  }, {
    "url": "assets/PlacesFormPage-C3XXjaGR.js",
    "revision": null
  }, {
    "url": "assets/PlacePage-fgqNY5Gp.js",
    "revision": null
  }, {
    "url": "assets/PlaceGallery-Be0Xqbrz.js",
    "revision": null
  }, {
    "url": "assets/orderHistoryPage-BK8U3xRv.js",
    "revision": null
  }, {
    "url": "assets/OrderDetailsPage-wSf-qDD9.js",
    "revision": null
  }, {
    "url": "assets/OrchardsPage-FV0yhRWe.js",
    "revision": null
  }, {
    "url": "assets/Notifications-DgpdErwf.js",
    "revision": null
  }, {
    "url": "assets/MapBox-c9WltRtK.js",
    "revision": null
  }, {
    "url": "assets/LogisticManagement-MmJZ8JlH.js",
    "revision": null
  }, {
    "url": "assets/leaflet-src-C7Ey8Mlp.js",
    "revision": null
  }, {
    "url": "assets/Landscape-B4Oe8mrb.js",
    "revision": null
  }, {
    "url": "assets/jspdf.es.min-DTGzPhAd.js",
    "revision": null
  }, {
    "url": "assets/index.es-CKJVCiqQ.js",
    "revision": null
  }, {
    "url": "assets/index-hMGBfvA1.css",
    "revision": null
  }, {
    "url": "assets/index-Dlb5zh98.js",
    "revision": null
  }, {
    "url": "assets/ImageGalleryModal-CVTbwGvn.js",
    "revision": null
  }, {
    "url": "assets/html2canvas.esm-DXEQVQnt.js",
    "revision": null
  }, {
    "url": "assets/HelpCenter-0OM863Gu.js",
    "revision": null
  }, {
    "url": "assets/Harvest-BLhfjWvJ.js",
    "revision": null
  }, {
    "url": "assets/googleMapsLoader-CYd1v70p.js",
    "revision": null
  }, {
    "url": "assets/FormStepper-CkYiFdYe.js",
    "revision": null
  }, {
    "url": "assets/FarmerProfilePage-BbNfuS-_.js",
    "revision": null
  }, {
    "url": "assets/FarmerProfileCompletion-CtMTHCYP.js",
    "revision": null
  }, {
    "url": "assets/EmptyState-CGZjT4gV.js",
    "revision": null
  }, {
    "url": "assets/droplet-szuKUMzt.js",
    "revision": null
  }, {
    "url": "assets/CustomButton-QZCjsRB4.js",
    "revision": null
  }, {
    "url": "assets/CropInformation-BwmHQFpD.js",
    "revision": null
  }, {
    "url": "assets/CoverageAreaScreen-DzBuqWjA.js",
    "revision": null
  }, {
    "url": "assets/CompanyDetails-DIrRrCmO.js",
    "revision": null
  }, {
    "url": "assets/cloud-sun-BYIVFtzr.js",
    "revision": null
  }, {
    "url": "assets/CartPage-DHPYjgf2.js",
    "revision": null
  }, {
    "url": "assets/bug-BHVNPtP2.js",
    "revision": null
  }, {
    "url": "assets/BookingsPage-CxUwrA5C.js",
    "revision": null
  }, {
    "url": "assets/BookingDates-BotYT3Ku.js",
    "revision": null
  }, {
    "url": "assets/apple-TtoA-eWX.js",
    "revision": null
  }, {
    "url": "assets/AccountNav-B5ewcjWw.js",
    "revision": null
  }, {
    "url": "manifest.webmanifest",
    "revision": "2cc50e37d6e5962182041e2805b13237"
  }], {});
  workbox.cleanupOutdatedCaches();
  workbox.registerRoute(new workbox.NavigationRoute(workbox.createHandlerBoundToURL("index.html")));

}));
