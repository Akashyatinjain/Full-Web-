const fs = require("fs");

fs.writeFile("msg.txt","BYYE",(err) => {
    if (err) throw err;
    console.log("gooodbye");
  });

fs.readFile("./msg.txt", "utf8", (err, data) => {//"utf8" == is for the text type of (objects)
  if (err) throw err;
  console.log(data);
});
                                  //PATHS
const path = require('path');

const filePath = path.join(__dirname, 'folder', 'file.txt');//path.join==join the path
console.log(filePath);  // e.g., /Users/you/folder/file.txt
// __filename = The full path of current path (/home/user/app/server.js)
//__dirname = The full path of the file that contains the current file (/home/user/app)

                                  //EVENTS 

const EventEmitter = require('events'); // remote system
const emitter = new EventEmitter();     // remote le liya

// Listener lagaya: agar koi "hello" bole to kya karna hai
emitter.on('hello', () => {
  console.log("Arre bhai, Hello bol diya kisi ne!");
});

// Ab hello bol diya (event emit)
emitter.emit('hello');


//_______________________________________________________________
//Module	  |       Description
// fs	      |       File System – to read/write files
// http	    |       Create HTTP server (basic web server)
// url	    |       Parse URLs easily
// path     |      	Work with file/directory paths
// os       |      	Get OS-level info (CPU, memory, etc.)
// events	  |       Create and handle custom events
// crypto   |     	Perform encryption, hashing, etc.
// stream   |      	Handle streaming data (e.g. video, audio)
// zlib     |       Compress/decompress files
// util	    |       Access utility functions like promisify()
//_______________________________________________________________