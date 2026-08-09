'use client'
import { useEffect, useState } from "react";
import Wrapper from "./components/Wrapper";
import { FolderGit2 } from "lucide-react";
import { createProject, deleteProjectById, getProjectsCreatedByUser } from "./action";
import { useUser } from "@clerk/nextjs";
import { toast } from "react-toastify";
import { Project } from "@/type";
import ProjectComponent from "./components/ProjectComponent";
import EmptyState from "./components/EmptyState";

export default function Home() {

  const { user } = useUser()
  const email = user?.primaryEmailAddress?.emailAddress as string
  const [name, setName] = useState("")
  const [description, setDescription] = useState("")
  const [projects, setProjects] = useState<Project[]>([])

  const fetchProjects = async (email: string) => {
    try {
      const myproject = await getProjectsCreatedByUser(email)
      setProjects(myproject)
      console.log(myproject)
    } catch (error) {
      console.error("Erreur lors du chargement des projets", error)
    }
  }

  const handleSubmit = async () => {
    try {
      const modal = document.getElementById('my_modal_3') as HTMLDialogElement
      const project = await createProject(name, description, email)

      if (modal) {
        modal.close()
      }
      setName("")
      setDescription("")
      fetchProjects(email)
      toast.success("Projets crée avec succès")
    } catch (error) {
      console.error("Erreur lors dela crétation du projet")
    }
  }

  useEffect(() => {
    if (email) {
      fetchProjects(email)
    }
  }, [email])

  const deleteProject = async (projectId: string) => {
    try {
      await deleteProjectById(projectId)
      fetchProjects(email)
      toast.success("Projet supprimé avec succès")
    } catch (error) {
      throw new Error("Erreur lors de la suppression du projet : " + error)
    }
  }

  return (
    <Wrapper>
      <div>
        {/* You can open the modal using document.getElementById('ID').showModal() method */}
        <button className="btn bouton btn-sm btn-primary" onClick={() => (document.getElementById('my_modal_3') as HTMLDialogElement).showModal()}>Nouveau Projet <FolderGit2 /></button>
        <dialog id="my_modal_3" className="modal">
          <div className="modal-box">
            <form method="dialog">
              {/* if there is a button in form, it will close the modal */}
              <button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">✕</button>
            </form>
            <h3 className="font-bold text-lg">Nouveau Projet</h3>
            <p className="py-4">Décrivez votre projet simplement grâce à la description</p>
            <div>
              <input
                placeholder="Nom du projet"
                type="text"
                className="border border-base-400 input input-bordered w-full mb-4 placeholder:text-sm"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
              <textarea
                placeholder="Description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="mb-4 textarea textarea-bordeder border border-base-400 resize-none w-full textarea-md placeholder:text-sm"
                required
              ></textarea>

              <button
                onClick={handleSubmit}
                className="bouton btn btn-primary"
              >
                Nouveau Projet <FolderGit2 />
              </button>
            </div>
          </div>
        </dialog>

        <div className="w-full mt-6">
          {projects.length > 0 ? (
            <ul className="w-full grid md:grid-cols-3 gap-4">
              {projects.map((project) => (
                <li key={project.id}>
                  <ProjectComponent
                    project={project}
                    admin={1}
                    style={true}
                    onDelete={deleteProject}
                  />
                </li>
              ))}
            </ul>
          ) : (
            <div>
              <EmptyState
                imageSrc="/empty-project.png"
                imageAlt="Picture of an empty project"
                message="Aucun projet Créer"
              />
            </div>
          )}
        </div>

      </div>
    </Wrapper>
  );
}
function userUser(): { user: any; } {
  throw new Error("Function not implemented.");
}

