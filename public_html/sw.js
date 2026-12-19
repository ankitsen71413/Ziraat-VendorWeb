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
    "revision": "dfa6aa7226e98af92e97122a00e0ace6"
  }, {
    "url": "assets/wrench-TDygCZAX.js",
    "revision": null
  }, {
    "url": "assets/workbox-window.prod.es5-BBnX5xw4.js",
    "revision": null
  }, {
    "url": "assets/WishListPage-HBWsYWG9.js",
    "revision": null
  }, {
    "url": "assets/WeatherPage-D6fpAuv5.js",
    "revision": null
  }, {
    "url": "assets/UserOrdersPage-XWQ9S9bT.js",
    "revision": null
  }, {
    "url": "assets/useOrderHistoryQuery-D9EB3zC1.js",
    "revision": null
  }, {
    "url": "assets/tree-pine-B_Domr0-.js",
    "revision": null
  }, {
    "url": "assets/TalkWithExpert-DhZ_awmK.js",
    "revision": null
  }, {
    "url": "assets/sun-IoiaMOxe.js",
    "revision": null
  }, {
    "url": "assets/sprout-4nVRPp9f.js",
    "revision": null
  }, {
    "url": "assets/SprayPage-CYg8o7L2.js",
    "revision": null
  }, {
    "url": "assets/spray-can-7oXe30pP.js",
    "revision": null
  }, {
    "url": "assets/Sitemap-CNnhPLAK.js",
    "revision": null
  }, {
    "url": "assets/SingleOrchardDetails-CQ9uPHWO.js",
    "revision": null
  }, {
    "url": "assets/SingleBookedPlace-DnD1SIc_.js",
    "revision": null
  }, {
    "url": "assets/SecondarySearchBar-CGxGIwOc.js",
    "revision": null
  }, {
    "url": "assets/ReviewPopup-COOl2zzl.js",
    "revision": null
  }, {
    "url": "assets/QuantitySelector-Ck0pqmjn.js",
    "revision": null
  }, {
    "url": "assets/purify.es-CC4Brkr_.js",
    "revision": null
  }, {
    "url": "assets/PlacesPage-BnoFjdvH.js",
    "revision": null
  }, {
    "url": "assets/PlacesFormPage-B_6DRXka.js",
    "revision": null
  }, {
    "url": "assets/PlacePage-C4EGwmTd.js",
    "revision": null
  }, {
    "url": "assets/PlaceGallery-BGf0y33X.js",
    "revision": null
  }, {
    "url": "assets/orderHistoryPage-DFqqkb6z.js",
    "revision": null
  }, {
    "url": "assets/OrderDetailsPage-v40EFK5l.js",
    "revision": null
  }, {
    "url": "assets/OrchardsPage-BPxNyPjm.js",
    "revision": null
  }, {
    "url": "assets/Notifications-rlJ9Qrrj.js",
    "revision": null
  }, {
    "url": "assets/MapBox-DdJf919v.js",
    "revision": null
  }, {
    "url": "assets/LogisticManagement-COhJEcFD.js",
    "revision": null
  }, {
    "url": "assets/leaflet-src-BGJ1YLrX.js",
    "revision": null
  }, {
    "url": "assets/Landscape-Bg6P8iRk.js",
    "revision": null
  }, {
    "url": "assets/jspdf.es.min-Bm3qeBY3.js",
    "revision": null
  }, {
    "url": "assets/index.es-SEvDiA4a.js",
    "revision": null
  }, {
    "url": "assets/index-hMGBfvA1.css",
    "revision": null
  }, {
    "url": "assets/index-C0IPBo0C.js",
    "revision": null
  }, {
    "url": "assets/ImageGalleryModal-miPCfjIk.js",
    "revision": null
  }, {
    "url": "assets/html2canvas.esm-DXEQVQnt.js",
    "revision": null
  }, {
    "url": "assets/HelpCenter-DC-Nd-S9.js",
    "revision": null
  }, {
    "url": "assets/Harvest-8YSO3J-j.js",
    "revision": null
  }, {
    "url": "assets/googleMapsLoader-j2EZ66Fg.js",
    "revision": null
  }, {
    "url": "assets/FormStepper-Ba9au2M_.js",
    "revision": null
  }, {
    "url": "assets/FarmerProfilePage-DuMOnVtn.js",
    "revision": null
  }, {
    "url": "assets/FarmerProfileCompletion-Dy7a4otz.js",
    "revision": null
  }, {
    "url": "assets/EmptyState-B4QY_AyM.js",
    "revision": null
  }, {
    "url": "assets/droplet-BTa6md5P.js",
    "revision": null
  }, {
    "url": "assets/CustomButton-DAKzDxOe.js",
    "revision": null
  }, {
    "url": "assets/CropInformation-DR9NIlES.js",
    "revision": null
  }, {
    "url": "assets/CoverageAreaScreen-BXrcnT7N.js",
    "revision": null
  }, {
    "url": "assets/CompanyDetails-B1qFiJpx.js",
    "revision": null
  }, {
    "url": "assets/cloud-sun-fRaXmDdS.js",
    "revision": null
  }, {
    "url": "assets/CartPage-B4r50oV2.js",
    "revision": null
  }, {
    "url": "assets/bug-DMGByKoa.js",
    "revision": null
  }, {
    "url": "assets/BookingsPage-Jjedg9Xh.js",
    "revision": null
  }, {
    "url": "assets/BookingDates-BXYN7OvS.js",
    "revision": null
  }, {
    "url": "assets/apple-CoELV5Hv.js",
    "revision": null
  }, {
    "url": "assets/AccountNav-C1jXiGwu.js",
    "revision": null
  }, {
    "url": "manifest.webmanifest",
    "revision": "2cc50e37d6e5962182041e2805b13237"
  }], {});
  workbox.cleanupOutdatedCaches();
  workbox.registerRoute(new workbox.NavigationRoute(workbox.createHandlerBoundToURL("index.html")));

}));
