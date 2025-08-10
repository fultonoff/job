import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Bold from '@tiptap/extension-bold'
import MenuBar from "./MenuBar";
import Heading from '@tiptap/extension-heading'
import TextAlign from '@tiptap/extension-text-align'
import Typography from '@tiptap/extension-typography'


const JobDescriptionEditor = () => {
  const editor = useEditor({
    extensions: [
      StarterKit,
      // Bold,
      //  Heading.configure({
      //   levels: [1, 2, 3],
      // }),
      TextAlign.configure({
        types: ['heading', 'paragraph'],
      }),
      Typography,
     
    ],
    immediatelyRender: false,
  });


  return <div className="w-full border rounded-lg bg-card overflow-hidden">
    <MenuBar editor={editor}/>
    <EditorContent editor={editor} />
  </div>;
};

export default JobDescriptionEditor;
