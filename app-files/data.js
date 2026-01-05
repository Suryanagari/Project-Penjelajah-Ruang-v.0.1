var APP_DATA = {
  "scenes": [
    {
      "id": "0-ta001_gerbang",
      "name": "ta001_gerbang",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.2293566666857056
      },
      "linkHotspots": [
        {
          "yaw": 0.030981088802107593,
          "pitch": -0.1469305825524252,
          "rotation": 1.5707963267948966,
          "target": "1-ta002_jalansalib"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-ta002_jalansalib",
      "name": "ta002_jalansalib",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 1.7105110143470572,
          "pitch": 0.2191164612249885,
          "rotation": 4.71238898038469,
          "target": "0-ta001_gerbang"
        },
        {
          "yaw": -2.8681180096460928,
          "pitch": 0.10528805146687503,
          "rotation": 6.283185307179586,
          "target": "2-ta003_salib"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-ta003_salib",
      "name": "ta003_salib",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0.6620453703390101,
        "pitch": 0.032982739837912334,
        "fov": 1.2293566666857056
      },
      "linkHotspots": [
        {
          "yaw": -1.9984486365690373,
          "pitch": 0.05656612878375,
          "rotation": 0,
          "target": "1-ta002_jalansalib"
        },
        {
          "yaw": 2.9344276075577334,
          "pitch": -0.022346197005363777,
          "rotation": 5.497787143782138,
          "target": "3-ta004_patung"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "3-ta004_patung",
      "name": "ta004_patung",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 1.133575455046012,
        "pitch": -0.10523127517074293,
        "fov": 1.2293566666857056
      },
      "linkHotspots": [
        {
          "yaw": -1.6904240762312686,
          "pitch": 0.3686088666567855,
          "rotation": 0,
          "target": "2-ta003_salib"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "Project Title",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": false,
    "fullscreenButton": false,
    "viewControlButtons": false
  }
};
