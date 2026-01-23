const url= "https://api.github.com/users"
const searchInput= document.getElementById('search');
const searchbtn= document.getElementById('searchbtn');
const profileContainer= document.getElementById('profileContainer');
const loading= document.getElementById('loading');


const generateProfile=(profile)=>{
    return`
    <div class="shadow-md m-auto shadow-black transition ease-in duration-500 hover:rotate-[-2deg] hover:scale-105 mt-8 ">
        <div class="top-sec flex justify-between p-5">
          <div class="left">
            <div class="avatar h-25 w-25 rounded-full">
              <img
                src="${profile.avatar_url}"
                alt="avatar" class="h-25 w-25 rounded-full"
              />
            </div>
            <p class="text-2xl font-bold">${profile.name}</p>
            <p>${profile.login}</p>
          </div>
          <div class="right cursor-pointer">
           <a href="${profile.html_url}" target="_blank" 
             class="border rounded-sm bg-purple-600 text-white px-2 cursor-pointer inline-block text-center">
            Check Profile
          </a>
            </button>

          </div>
        </div>
        <div class="about pr-5 pl-5">
          <p class="font-bold text-3xl">About</p>
          <p>${profile.bio}</p>
        </div>
        <div class="follow flex justify-between pr-5 pl-5 mt-[2rem] pb-5">
          <div class="followers">
            <p class="font-bold text-2xl">Followers</p>
            <p>${profile.followers}</p>
          </div>
          <div class="followings">
            <p class="font-bold text-2xl">Followings</p>
            <p>${profile.following}</p>
          </div>
          <div class="repos">
            <p class="font-bold text-2xl">Repos</p>
            <p>${profile.public_repos}</p>
          </div>
        </div>
      </div>
    `
}


const FetchProfile= async ()=>{
    const username=searchInput.value
    loading.innerText="Loading...."
    loading.style.color="black";

    try{
        const resp = await fetch(`${url}/${username}`);
        const data = await resp.json();
        

        if(data.bio){
            loading.innerText="";
            profileContainer.innerHTML=generateProfile(data);
        } else{
            loading.innerHTML=data.message;
            loading.style.color="red";
        }
    } catch{
        console.log("Some error occured");
        loading.innerText="";
    }

}
 
searchbtn.addEventListener('click',FetchProfile)

