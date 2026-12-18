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
    "revision": "dd0e2d8055542ba801739d9658ace9b9"
  }, {
    "url": "assets/wrench-BKiv10R3.js",
    "revision": null
  }, {
    "url": "assets/workbox-window.prod.es5-BBnX5xw4.js",
    "revision": null
  }, {
    "url": "assets/WishListPage-BKQ9BZfx.js",
    "revision": null
  }, {
    "url": "assets/WeatherPage-__DRpJsQ.js",
    "revision": null
  }, {
    "url": "assets/UserOrdersPage-CVyTR79g.js",
    "revision": null
  }, {
    "url": "assets/useOrderHistoryQuery-E_8qG7pr.js",
    "revision": null
  }, {
    "url": "assets/tree-pine-NoTMaaHl.js",
    "revision": null
  }, {
    "url": "assets/TalkWithExpert-CcJn4eKC.js",
    "revision": null
  }, {
    "url": "assets/sun-YdLakYhm.js",
    "revision": null
  }, {
    "url": "assets/sprout-ztjp78iq.js",
    "revision": null
  }, {
    "url": "assets/SprayPage-N2okoDme.js",
    "revision": null
  }, {
    "url": "assets/spray-can-P_tkQaBS.js",
    "revision": null
  }, {
    "url": "assets/Sitemap-CqUKPk2Y.js",
    "revision": null
  }, {
    "url": "assets/SingleOrchardDetails-CS_bw3H4.js",
    "revision": null
  }, {
    "url": "assets/SingleBookedPlace-D3mXBjbT.js",
    "revision": null
  }, {
    "url": "assets/SecondarySearchBar-DbLlRVaz.js",
    "revision": null
  }, {
    "url": "assets/ReviewPopup-BfolavBI.js",
    "revision": null
  }, {
    "url": "assets/QuantitySelector-7RxcxCU-.js",
    "revision": null
  }, {
    "url": "assets/purify.es-CC4Brkr_.js",
    "revision": null
  }, {
    "url": "assets/PlacesPage-6EGmk5l5.js",
    "revision": null
  }, {
    "url": "assets/PlacesFormPage-CnVCrMx4.js",
    "revision": null
  }, {
    "url": "assets/PlacePage-DNF3hZkn.js",
    "revision": null
  }, {
    "url": "assets/PlaceGallery-B4zkhxzR.js",
    "revision": null
  }, {
    "url": "assets/orderHistoryPage-DnSBMM5R.js",
    "revision": null
  }, {
    "url": "assets/OrderDetailsPage-DakFTkL3.js",
    "revision": null
  }, {
    "url": "assets/OrchardsPage-B5oZ9iRA.js",
    "revision": null
  }, {
    "url": "assets/Notifications-FIVc7A11.js",
    "revision": null
  }, {
    "url": "assets/MapBox-KyX1tljS.js",
    "revision": null
  }, {
    "url": "assets/LogisticManagement-CJzmNnZG.js",
    "revision": null
  }, {
    "url": "assets/leaflet-src-SsN_MI5P.js",
    "revision": null
  }, {
    "url": "assets/Landscape-BunDdHmO.js",
    "revision": null
  }, {
    "url": "assets/jspdf.es.min-Bpbp8_ew.js",
    "revision": null
  }, {
    "url": "assets/index.es-CFoEJN2E.js",
    "revision": null
  }, {
    "url": "assets/index-icgpWuRM.css",
    "revision": null
  }, {
    "url": "assets/index-CKmTRDvJ.js",
    "revision": null
  }, {
    "url": "assets/ImageGalleryModal-7aQHJwYy.js",
    "revision": null
  }, {
    "url": "assets/html2canvas.esm-DXEQVQnt.js",
    "revision": null
  }, {
    "url": "assets/HelpCenter-9mTSCGoD.js",
    "revision": null
  }, {
    "url": "assets/Harvest-AxSz7za4.js",
    "revision": null
  }, {
    "url": "assets/googleMapsLoader-BHSOZvUY.js",
    "revision": null
  }, {
    "url": "assets/FormStepper-DuSDdB82.js",
    "revision": null
  }, {
    "url": "assets/FarmerProfilePage-B5nhHhl1.js",
    "revision": null
  }, {
    "url": "assets/FarmerProfileCompletion-Bah8wlf5.js",
    "revision": null
  }, {
    "url": "assets/EmptyState-CRH4B1GU.js",
    "revision": null
  }, {
    "url": "assets/droplet-BHxbu4t1.js",
    "revision": null
  }, {
    "url": "assets/CustomButton-BxKAjhmB.js",
    "revision": null
  }, {
    "url": "assets/CropInformation-CFbUcamL.js",
    "revision": null
  }, {
    "url": "assets/CoverageAreaScreen-cRhfcY7z.js",
    "revision": null
  }, {
    "url": "assets/CompanyDetails-DCB5kyNj.js",
    "revision": null
  }, {
    "url": "assets/cloud-sun-ByC-b4Ot.js",
    "revision": null
  }, {
    "url": "assets/CartPage-BFq4V8ew.js",
    "revision": null
  }, {
    "url": "assets/bug-D4jOP8LY.js",
    "revision": null
  }, {
    "url": "assets/BookingsPage-BQyZG1Wm.js",
    "revision": null
  }, {
    "url": "assets/BookingDates-sa9vbLWD.js",
    "revision": null
  }, {
    "url": "assets/apple-DxMofLzi.js",
    "revision": null
  }, {
    "url": "assets/AccountNav-zmQnrqEZ.js",
    "revision": null
  }, {
    "url": "manifest.webmanifest",
    "revision": "2cc50e37d6e5962182041e2805b13237"
  }], {});
  workbox.cleanupOutdatedCaches();
  workbox.registerRoute(new workbox.NavigationRoute(workbox.createHandlerBoundToURL("index.html")));

}));
