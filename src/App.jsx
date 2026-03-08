import {Route,createBrowserRouter,createRoutesFromElements,RouterProvider} from 'react-router-dom';
import HomePage from './pages/HomePage';
import MainLayout from './layouts/MainLayout';
import JobsPage from './pages/JobsPage';
import NotFoundPage from './pages/NotFoundPage';
import JobPage,{jobLoader} from './pages/jobPage';
import AddJobPage from './pages/AddJobPage';
import EditJobPage from './pages/EditJobPage';

//Remebere to toast notification you have to install a package and there is also package for logo these are not added

const App = () => {
  //Add new job
  const addJob=async(newJob)=>{
    const res=await fetch('/api/jobs',{
      
      method:'POST',
      headers:{
        'Content-Type':'application/json'
      },
      body: JSON.stringify(newJob)

      });
      return;

};

      //Delete job
      const deleteJob=async(id)=>{
        const res=await fetch(`/api/jobs/${id}`,{
      
      method:'DELETE',

      });
      return;
      }

      //Update

      const updateJob=async(job)=>{
        const res=await fetch(`/api/jobs/${job.id}`,{
      
      method:'PUT',
      headers:{
        'Content-Type':'application/json'
      },
      body: JSON.stringify(job)

      });
      return;
      }

const router=createBrowserRouter(createRoutesFromElements(
  <Route path='/' element={<MainLayout/>}>
    <Route index element={<HomePage />} />
    <Route path='/jobs' element={<JobsPage/>}/>
    <Route path='/add-jobs' element={<AddJobPage addJobSubmit={addJob}/>}/>

     <Route path='/edit-job/:id' element={<EditJobPage updateJobSubmit={updateJob} />} loader={jobLoader}/>

     <Route path='/jobs/:id' element={<JobPage deleteJob={deleteJob}/>} loader={jobLoader}/>

    <Route path='*' element={<NotFoundPage/>}/>
  </Route>

))
  return <RouterProvider router={router}  />
};

export default App;

