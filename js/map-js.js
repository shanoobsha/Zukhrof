if ($('#google-d8Map').length) {
	
	var markers = new Array();
	var locations = [
	
['Lorem Ipsum Villa',  'https://auratechnologies.in/projects/zukhrof/images/Properties_01.png', 'https://auratechnologies.in/projects/zukhrof/images/villa_icon.svg', '900QAR', 'https://auratechnologies.in/projects/zukhrof/images/Properties_01.png',  'https://goo.gl/maps/xUxuQdtYXCqj3aw8A', 25.2973586, 51.4899909, 'pp'], 
['Lorem Ipsum Flat',  'https://auratechnologies.in/projects/zukhrof/images/Properties_01.png', 'https://auratechnologies.in/projects/zukhrof/images/villa_icon.svg', '1800QAR', 'https://auratechnologies.in/projects/zukhrof/images/Properties_01.png', 'https://goo.gl/maps/dbdSXbfKjVCp9Kw99', 25.2770752, 51.509036, 'pp'], 
['Lorem Ipsum Apartment', 'https://auratechnologies.in/projects/zukhrof/images/Properties_01.png', 'https://auratechnologies.in/projects/zukhrof/images/villa_icon.svg', '1100QAR', 'https://auratechnologies.in/projects/zukhrof/images/Properties_01.png', 'https://goo.gl/maps/dDeM6kQaiKpTqGzf6', 25.2708883, 51.510665, 'pp'], 
	];

	var style = [{
		"elementType": "geometry",
		"stylers": [
		  {
			"color": "#f5f5f5"
		  }
		]
	  },
	  {
		"elementType": "labels.icon",
		"stylers": [
		  {
			"visibility": "off"
		  }
		]
	  },
	  {
		"elementType": "labels.text.fill",
		"stylers": [
		  {
			"color": "#616161"
		  }
		]
	  },
	  {
		"elementType": "labels.text.stroke",
		"stylers": [
		  {
			"color": "#f5f5f5"
		  }
		]
	  },
	  {
		"featureType": "administrative.land_parcel",
		"elementType": "labels.text.fill",
		"stylers": [
		  {
			"color": "#bdbdbd"
		  }
		]
	  },
	  {
		"featureType": "poi",
		"elementType": "geometry",
		"stylers": [
		  {
			"color": "#eeeeee"
		  }
		]
	  },
	  {
		"featureType": "poi",
		"elementType": "labels.text.fill",
		"stylers": [
		  {
			"color": "#757575"
		  }
		]
	  },
	  {
		"featureType": "poi.park",
		"elementType": "geometry",
		"stylers": [
		  {
			"color": "#e5e5e5"
		  }
		]
	  },
	  {
		"featureType": "poi.park",
		"elementType": "labels.text.fill",
		"stylers": [
		  {
			"color": "#9e9e9e"
		  }
		]
	  },
	  {
		"featureType": "road",
		"elementType": "geometry",
		"stylers": [
		  {
			"color": "#ffffff"
		  }
		]
	  },
	  {
		"featureType": "road.arterial",
		"elementType": "labels.text.fill",
		"stylers": [
		  {
			"color": "#757575"
		  }
		]
	  },
	  {
		"featureType": "road.highway",
		"elementType": "geometry",
		"stylers": [
		  {
			"color": "#dadada"
		  }
		]
	  },
	  {
		"featureType": "road.highway",
		"elementType": "labels.text.fill",
		"stylers": [
		  {
			"color": "#616161"
		  }
		]
	  },
	  {
		"featureType": "road.local",
		"elementType": "labels.text.fill",
		"stylers": [
		  {
			"color": "#9e9e9e"
		  }
		]
	  },
	  {
		"featureType": "transit.line",
		"elementType": "geometry",
		"stylers": [
		  {
			"color": "#e5e5e5"
		  }
		]
	  },
	  {
		"featureType": "transit.station",
		"elementType": "geometry",
		"stylers": [
		  {
			"color": "#eeeeee"
		  }
		]
	  },
	  {
		"featureType": "water",
		"elementType": "geometry",
		"stylers": [
		  {
			"color": "#c9c9c9"
		  }
		]
	  },
	  {
		"featureType": "water",
		"elementType": "labels.text.fill",
		"stylers": [
		  {
			"color": "#9e9e9e"
		  }
		]
	  }];

// Map config
	var mapElem = $('#google-d8Map'),
		lat = mapElem.data('lat'),
		lng = mapElem.data('lng'),
		mapCenter = new google.maps.LatLng(lat, lng),
		mapOptions = {
			center: mapCenter,
			zoom: 13,
			panControl: false,
			zoomControl: false,
			fullscreenControl:false,
			clickableIcons: false,
			mapTypeControl: false,
			streetViewControl: false,
			mapTypeId: google.maps.MapTypeId.ROADMAP,
			scrollwheel: false,
			styles: style,
			},
		map = new google.maps.Map(document.getElementById("google-d8Map"), mapOptions),
		d8Layer = new google.maps.KmlLayer({
			url:'http://devindavid.com/coan/gMaps/districtBorderLayer.kml',
			map: map,
			suppressInfoWindows: true,
			preserveViewport: true
		});
		
	function CustomZoomControl(controlDiv, map) {
		var controlsZoomIn = document.getElementById('map-zoom-in'),
			controlsZoomOut = document.getElementById('map-zoom-out'),
			controlsFullScreen = document.getElementById('map-fullscreen');
			mapElem = document.getElementById('google-d8Map');
						
		controlDiv.appendChild(controlsZoomIn);
		controlDiv.appendChild(controlsZoomOut);
		controlDiv.appendChild(controlsFullScreen);

//click event listeners and zoom-in/out 
		google.maps.event.addDomListener(controlsZoomIn, 'click', function() {
			map.setZoom(map.getZoom() + 1)
			if (map.getZoom() == 13) {
			map.panTo(mapCenter);
		}

		});
		google.maps.event.addDomListener(controlsZoomOut, 'click', function() {
			map.setZoom(map.getZoom() - 1);
		if (map.getZoom() == 13) {
			map.panTo(mapCenter);
		}
			
		});
		
// Fullscreen Toggle

var enterFullscreen = function(el) {
	if(el.requestFullscreen) {
		el.requestFullscreen();
	} else if(el.msRequestFullscreen) {
		el.msRequestFullscreen();
	} else if(el.mozRequestFullScreen) {
		el.mozRequestFullScreen();
	} else if(el.webkitRequestFullscreen) {
		el.webkitRequestFullscreen();
	} else {
		noFullscreenSupport();
	}
		
};

var exitFullscreen = function() {
	if(document.exitFullscreen) {
		document.exitFullscreen();
	} else if(document.msExitFullscreen) {
		document.msExitFullscreen();
	} else if(document.mozCancelFullScreen) {
		document.mozCancelFullScreen();
	} else if(document.webkitExitFullscreen) {
		document.webkitExitFullscreen();
	} else {
		noFullscreenSupport();
	}
			
};

var noFullscreenSupport = function() {
	alert('Your browser does not support the Fullscreen API.');
};

google.maps.event.addDomListener(controlsFullScreen, 'click', function(e) {
	e.preventDefault();
	if((window.innerWidth === screen.width && window.innerHeight === screen.height) || (window.fullScreen)) {
		exitFullscreen(mapElem);
	} else {
		enterFullscreen(mapElem);
	}	
});

var eventList = ["fullscreenchange", "MSFullscreenChange", "mozfullscreenchange", "webkitfullscreenchange"];
for(event of eventList) {
	window.addEventListener(event, function() {
		if(controlsFullScreen.classList.contains('fullScreenMode')) {
			controlsFullScreen.classList.add('smallMap');
			controlsFullScreen.classList.remove('fullScreenMode');
			mapElem.classList.remove('fullScreenMap');
			google.maps.event.trigger(map, 'resize');
			map.setZoom(13);
			map.panTo(new google.maps.LatLng(lat, lng));

			mapElem.classList.remove('fullScreenMap');
		} else if(controlsFullScreen.classList.contains('smallMap')) {
			controlsFullScreen.classList.remove('smallMap');
			controlsFullScreen.classList.add('fullScreenMode');
			mapElem.classList.add('fullScreenMap');
			google.maps.event.trigger(map, 'resize');
			map.setZoom(14);
			map.setCenter(new google.maps.LatLng(lat, lng));
		}
	});
}

	};

		var zoomControlDiv = document.createElement('div'),
			zoomControl = new CustomZoomControl(zoomControlDiv, map);
			
		map.controls[google.maps.ControlPosition.LEFT_BOTTOM].push(zoomControlDiv);
		zoomControlDiv.setAttribute("id", "zoomButtons");

  
// == Map Markers ==

	var infowindow = new google.maps.InfoWindow();
	var marker, i;
	for (i = 0; i < locations.length; i++) {
		
		marker = new google.maps.Marker({
			position: new google.maps.LatLng(locations[i][6], locations[i][7]),
			map: map,
			icon: "https://auratechnologies.in/projects/zukhrof/images/location_marker.svg",
			text: '" + locations[i][5] + "'
		});
		
		markers.push(marker);
		

		google.maps.event.addListener(marker, 'click', (function(marker, i){
			return function() {
				infowindow.setContent("<div class='mapMark'><div class='ttl'>" + locations[i][0] + "</div><div class='cnt'><div class='lft'><img src='" + locations[i][1] + "' /></div><div class='rgt'> <img src='" + locations[i][2] + "' /> <div class='prc'>" + locations[i][3] + "</div> </div>  </div><div class='gt'><div class='lft'><a href='" + locations[i][4] + "' target='_blank'>View Details</a></div><div class='rgt'><a href='" + locations[i][5] + "' target='_blank'>Get Direction</a></div> </div> </div>");
				infowindow.open(map, marker);
				
				if (map.getZoom() == 13 || map.getZoom() < 13){
					map.panTo(new google.maps.LatLng((locations[i][6] + 0.0225), locations[i][7]));
				} else if (map.getZoom() == 14 || map.getZoom() < 14){
					map.panTo(new google.maps.LatLng((locations[i][6] + 0.01), locations[i][7]));
				} else if (map.getZoom() == 15 || map.getZoom() < 15){
					map.panTo(new google.maps.LatLng((locations[i][6] + 0.005), locations[i][7]));
				} else if (map.getZoom() == 16 || map.getZoom() < 16){
					map.panTo(new google.maps.LatLng((locations[i][6] + 0.0025), locations[i][7]));
				} else if (map.getZoom() == 17 || map.getZoom() < 17){
					map.panTo(new google.maps.LatLng((locations[i][6] + 0.001), locations[i][7]));
				}
			}

		})(marker, i));
		
		google.maps.event.addListener(map, 'click', function() {
			infowindow.close();
		});

		google.maps.event.addListener(d8Layer, 'click', function() {
			infowindow.close();
		});

	}
	
// == shows all markers ==
function show(category) {
	for (var i = 0; i < locations.length; i++) {
		if (locations[i][5] == category) {
			markers[i].setVisible(true);
		}
	}
}
// == hides all markers  ==

if (mapElem.classList.contains('hidePolling')) {
	hide("pp");
}
function hide(category) {
	for (var i = 0; i < locations.length; i++) {
		if (locations[i][5] == category) {
			markers[i].setVisible(false);
		}
	}
}
// == show or hide Markers initially ==
$(".checkbox").click(function() {
	var cat = $(this).attr("value");
	// If checked
	if ($(this).is(":checked")) {
		show(cat);
	} else {
		hide(cat);
	}
});

// == InfoWindow customization ==

google.maps.event.addListener(infowindow, 'domready', function() {

var iwOuter = $('.gm-style-iw');
var iwParent = iwOuter.parent();
var iwBackground = iwOuter.prev();


// Removes background shadow DIV
iwBackground.children(':nth-child(2)').remove();

// Removes white background DIV
iwBackground.children(':nth-child(3)').remove();

// keeps the info window from becoming highlighted when clicked
iwParent.addClass('noSelect');

// tail shadow color
iwBackground.children(':nth-child(3)').find('div').children().css({backgroundColor: '#EAF4F6', 'box-shadow': 'rgba(72, 181, 233, 0.6) 0px 1px 6px', 'z-index' : '1'});

// close button div
var iwCloseBtn = iwOuter.next();
var iwCloseX = iwCloseBtn.children();

iwCloseBtn.css({backgroundImage: "url(https://s3.amazonaws.com/6rnee2inolg5dt3fnr2ih5tnri3orlnfoe2g2d63h/closeX.svg)", backgroundColor: "#ADDCCF", right: '37.5px', top: '0px', width: "30px", height: "30px", 'border-radius': '25px', 'box-shadow': '0 0 5px #3990B9'});
iwCloseX.remove();


});

}