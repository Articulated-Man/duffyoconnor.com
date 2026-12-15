$(document).ready(function() {
	var form_opts = {
		validateOptions: {
			rules: {
				zip_code: {
      		required: true,
      		zip_code: true
    		}
  		},
			messages: {
				zip_code: {
      		required: "Invalid zip",
      		zip_code: "Invalid zip"
    		},
				email: {
      		required: "Invalid email",
      		email: "Invalid email"
    		}
  		}
		}
	}
	
	$("#join-long,#subscribe").trilogyForm(form_opts);	
  $("#subscribe").restore_form_values();

	  $('#scrolling').infinitescroll({
			loading: {
					finished: undefined,
					finishedMsg: "<em>No more posts</em>",
					img: "/theme/img/ajax-loader-2.gif",
					msg: null,
					msgText: "<em>Loading more...</em>",
					selector: "#scrolling",
					speed: 'fast',
					start: undefined
			},
			state: {
					isDuringAjax: false,
					isInvalidPage: false,
					isDestroyed: false,
					isDone: false, // For when it goes all the way through the archive.
					isPaused: false,
					currPage: 1
			},
			debug: true, // set to true to log various info to the console
			behavior: undefined,
			binder: $(window),
			nextSelector: "section.more a:first",
			navSelector: "section.more",
			contentSelector: "#scrolling", // rename to pageFragment
			extraScrollPx: 0,
			itemSelector: "div.scrolling-content",
			animate: true,
			pathParse: undefined,
			dataType: 'html',
			appendCallback: true,
			bufferPx: 40,
			errorCallback: function () { },
			infid: 0, //Instance ID
			pixelsFromNavToBottom: 150,
			path: undefined, // Can either be an array of URL parts (e.g. ["/page/", "/"]) or a function that accepts the page number and returns a URL
			prefill: true // When the document is smaller than the window, load data until the document is larger or links are exhausted
	}, function(newElements){ 
			twttr.widgets.load();
			try{
        FB.XFBML.parse(); 
			}catch(ex){}} 
	);
	
	$('#scrolling-news').infinitescroll({
			loading: {
					finished: undefined,
					finishedMsg: "<em>No more posts</em>",
					img: "/theme/img/ajax-loader-2.gif",
					msg: null,
					msgText: "<em>Loading more...</em>",
					selector: "#scrolling-news",
					speed: 'fast',
					start: undefined
			},
			state: {
					isDuringAjax: false,
					isInvalidPage: false,
					isDestroyed: false,
					isDone: false, // For when it goes all the way through the archive.
					isPaused: false,
					currPage: 1
			},
			debug: true, // set to true to log various info to the console
			behavior: undefined,
			binder: $(window),
			nextSelector: "div.more a:first",
			navSelector: "div.more",
			contentSelector: "#scrolling-news", // rename to pageFragment
			extraScrollPx: 0,
			itemSelector: "div.scrolling-content",
			animate: true,
			pathParse: undefined,
			dataType: 'html',
			appendCallback: true,
			bufferPx: 40,
			errorCallback: function () { },
			infid: 0, //Instance ID
			pixelsFromNavToBottom: 150,
			path: undefined, // Can either be an array of URL parts (e.g. ["/page/", "/"]) or a function that accepts the page number and returns a URL
			prefill: true // When the document is smaller than the window, load data until the document is larger or links are exhausted
			
	});
  
});
