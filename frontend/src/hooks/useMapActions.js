import { useCallback } from 'react'
import { useMap } from '../context/MapContext'
import { executeMapActions } from '../utils/mapActionHandler'

export function useMapActions() {
  const { mapState, setMapState } = useMap()

  const executeActions = useCallback((actions, routeContext = {}) => {
    setMapState((currentState) => {
      const result = executeMapActions(actions, currentState, routeContext)
      return result.state
    })
  }, [setMapState])

  return {
    executeActions,
    actionErrors: mapState.actionErrors || [],
  }
}
