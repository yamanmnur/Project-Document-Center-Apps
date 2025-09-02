<script lang="ts">
import { useEditor, EditorContent } from '@tiptap/vue-3'
// import StarterKit from '@tiptap/starter-kit'
import { BubbleMenu } from '@tiptap/vue-3/menus'
import { DragHandle } from '@tiptap/extension-drag-handle-vue-3'
import NodeRange from '@tiptap/extension-node-range'
import { BulletList, ListItem } from '@tiptap/extension-list'
import Paragraph from '@tiptap/extension-paragraph'
import Text from '@tiptap/extension-text'
import Document from '@tiptap/extension-document'
import Bold from '@tiptap/extension-bold'
import Italic from '@tiptap/extension-italic'
import Strike from '@tiptap/extension-strike'
import { Placeholder } from '@tiptap/extensions'

export default {
  name: 'EditorPage',
  components: {
    EditorContent,
    BubbleMenu,
    DragHandle,
  },

  mounted() {
    this.editor?.setEditable(true)
  },

  setup() {
    const editor = useEditor({
      extensions: [
        // StarterKit,
        NodeRange.configure({
          key: null,
        }),
        Document,
        Text,
        Paragraph,
        BulletList,
        ListItem,
        Bold,
        Italic,
        Strike,
        Placeholder.configure({
          placeholder: 'Type your text here...',
        }),
      ],
      editorProps: {
        attributes: {
          class:
            'prose prose-sm sm:prose lg:prose-lg xl:prose-2xl m-0 focus:outline-none h-100 select-auto',
        },
      },
    })

    return { editor }
  },

  beforeUnmount() {
    this.editor?.destroy()
  },
}
</script>
<template>
  <div className="min-h-screen bg-[#eff3f4] flex items-center justify-center px-4">
    <div className="w-1/2 h-full bg-white rounded-xl shadow-md p-6 space-y-6">
      <div className="">
        <h1 className="text-2xl font-semibold text-gray-800">Doc</h1>
        <p className="text-gray-500 text-sm">Create Your Docs</p>

        <bubble-menu :editor="editor" v-if="editor">
          <div class="bg-gray-100 border border-gray-200 rounded-md shadow-md flex">
            <button
              @click="editor.chain().focus().toggleBold().run()"
              :class="
                `btn btn-sm cursor-pointer hover:bg-gray-200 py-2 px-4 rounded-md  ` +
                { 'is-active': editor.isActive('bold') }
              "
            >
              Bold
            </button>
            <button
              @click="editor.chain().focus().toggleItalic().run()"
              :class="
                `btn btn-sm cursor-pointer hover:bg-gray-200 py-2 px-4 rounded-md ` +
                { 'is-active': editor.isActive('italic') }
              "
            >
              Italic
            </button>
            <button
              @click="editor.chain().focus().toggleStrike().run()"
              :class="
                `btn btn-sm cursor-pointer hover:bg-gray-200 py-2 px-4 rounded-md ` +
                { 'is-active': editor.isActive('strike') }
              "
            >
              Strike
            </button>
          </div>
        </bubble-menu>
        <drag-handle v-if="editor" :editor="editor">
          <div>[]</div>
        </drag-handle>
        <editor-content :editor="editor" />
      </div>
    </div>
  </div>
</template>

<style lang="scss">
@layer base {
  ul,
  ol {
    all: revert;
  }
}
/* Basic editor styles */
.tiptap {
  :first-child {
    margin-top: 0;
  }

  /* List styles */
  ul,
  ol {
    padding: 0 1rem;
    margin: 1.25rem 1rem 1.25rem 0.4rem;

    li p {
      margin-top: 0.25em;
      margin-bottom: 0.25em;
    }
  }
}

/* Code and preformatted text styles */
code {
  background-color: var(--purple-light);
  border-radius: 0.4rem;
  color: var(--black);
  font-size: 0.85rem;
  padding: 0.25em 0.3em;
}

pre {
  background: var(--black);
  border-radius: 0.5rem;
  color: var(--white);
  font-family: 'JetBrainsMono', monospace;
  margin: 1.5rem 0;
  padding: 0.75rem 1rem;

  code {
    background: none;
    color: inherit;
    font-size: 0.8rem;
    padding: 0;
  }
}

blockquote {
  border-left: 3px solid var(--gray-3);
  margin: 1.5rem 0;
  padding-left: 1rem;
}

hr {
  border: none;
  border-top: 1px solid var(--gray-2);
  margin: 2rem 0;
}

/* Placeholder (at the top) */
p.is-editor-empty:first-child::before {
  color: oklch(87.2% 0.01 258.338);
  content: attr(data-placeholder);
  float: left;
  height: 0;
  pointer-events: none;
}

.ProseMirror ::selection {
  background: rgba(59, 130, 246, 0.3) !important; /* Tailwind blue-500 with opacity */
}

.ProseMirror *::selection {
  background: rgba(59, 130, 246, 0.3) !important;
}

.ProseMirror-selectednode {
  outline: 2px solid rgba(59, 130, 246, 0.6) !important;
}
</style>
