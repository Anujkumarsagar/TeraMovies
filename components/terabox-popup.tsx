import { useState } from 'react'
import { Copy, X } from 'lucide-react'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

interface TeraboxPopupProps {
  isOpen: boolean
  videoLink: string
  setIsPopupOpen: React.Dispatch<React.SetStateAction<boolean>>
}

export function TeraboxPopup({ isOpen, videoLink, setIsPopupOpen }: TeraboxPopupProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText(videoLink)
    setCopied(true)
    setTimeout(() => setCopied(false) , 2000)
    setTimeout(() => setIsPopupOpen(false) , 800)
    
  }

  return (
    <Dialog open={isOpen}  onOpenChange={setIsPopupOpen}>
      <DialogContent className="sm:scale-50 text-white">
        <DialogHeader>
          <DialogTitle className="text-center">Terabox Link</DialogTitle>
        </DialogHeader>
        <div className="flex items-center space-x-2">
          <Input
            readOnly
            value={videoLink}
            className="flex-1 bg-black rounded-xl"
          />
          <Button size="icon" onClick={handleCopy}>
            {copied ? <span className="text-green-500">✓</span> : <Copy className="h-4 w-4 " />}
          </Button>
        </div>
        <Button
          variant="outline"
          className="mt-4 w-full rounded-full bg-red-500"
          onClick={() => window.open(videoLink, '_blank')}
        >
          Open Link
        </Button>
      </DialogContent>
    </Dialog>
  )
}

