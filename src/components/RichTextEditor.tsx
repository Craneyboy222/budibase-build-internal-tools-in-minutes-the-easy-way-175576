import React, { useState } from 'react';
import { EditorState, convertToRaw } from 'draft-js';
import Editor from 'draft-js-plugins-editor';
import createToolbarPlugin from 'draft-js-static-toolbar-plugin';
import 'draft-js/dist/Draft.css';
import 'draft-js-static-toolbar-plugin/lib/plugin.css';

const toolbarPlugin = createToolbarPlugin();
const { Toolbar } = toolbarPlugin;

const RichTextEditor = () => {
  const [editorState, setEditorState] = useState(() => EditorState.createEmpty());

  const handleEditorChange = (state: EditorState) => {
    setEditorState(state);
  };

  const handleSave = () => {
    const contentState = editorState.getCurrentContent();
    const rawContent = convertToRaw(contentState);
    // Save rawContent to the server
    console.log('Content saved:', JSON.stringify(rawContent));
  };

  return (
    <div aria-label="Rich Text Editor">
      <Toolbar />
      <Editor editorState={editorState} onChange={handleEditorChange} plugins={[toolbarPlugin]} />
      <button onClick={handleSave} className="mt-2 p-2 bg-blue-500 text-white rounded">Save</button>
    </div>
  );
};

export default RichTextEditor;